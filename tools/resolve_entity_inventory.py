#!/usr/bin/env python3
"""Resolve private inventory references without loading or outputting rule prose."""
import argparse
from collections import Counter, defaultdict
from contextlib import closing, ExitStack
import json
from pathlib import Path
import re
import sqlite3
import zipfile

MAX_DB = 128 * 1024 * 1024
CHAPTERS = {
    'monster': {'Monsters A–Z', 'Animals'}, 'spell': {'Spells'},
    'item': {'Equipment', 'Magic Items'}, 'class': {'Classes'},
    'subclass': {'Classes'}, 'species': {'Character Origins'},
    'background': {'Character Origins'}, 'feat': {'Feats'},
    'action': {'Rules Glossary'}, 'condition': {'Rules Glossary'},
}


def database(path, member):
    path = Path(path).resolve(strict=True)
    if path.suffix.lower() == '.zip':
        with zipfile.ZipFile(path) as z:
            infos = [entry for entry in z.infolist() if entry.filename == member]
            if len(infos) != 1 or not 0 < infos[0].file_size <= MAX_DB:
                raise ValueError(f'expected one bounded {member} in ZIP')
            data = z.read(infos[0])
        db = sqlite3.connect(':memory:')
        db.deserialize(data)
    else:
        db = sqlite3.connect(path.as_uri() + '?mode=ro', uri=True)
    db.execute('PRAGMA query_only=ON')
    db.execute('PRAGMA trusted_schema=OFF')
    return db


def norm(value):
    return value.strip().casefold()


def headings(db):
    """Exact normalised headings in category-specific SRD sections, not content."""
    result = defaultdict(set)
    if db is None:
        return result
    meta = dict(db.execute('SELECT key,value FROM metadata'))
    if json.loads(meta.get('source', 'null')) != 'System Reference Document 5.2.1':
        raise ValueError('expected SRD 5.2.1 heading index')
    for chapter, titles in db.execute('SELECT chapter,headings FROM pages'):
        for category, chapters in CHAPTERS.items():
            if chapter not in chapters:
                continue
            for title in titles.splitlines():
                name = title.strip()
                parent = ''
                if category == 'item':
                    name = re.sub(r'\s*\([\d,.]+\s+(?:CP|SP|EP|GP|PP)\)$', '', name)
                if category == 'subclass':
                    parent, sep, name = name.partition(' Subclass: ')
                    if not sep:
                        continue
                if name:
                    result[category, norm(name), norm(parent)].add((chapter, title))
    return result


ITEM_CATEGORIES = {
    'armor', 'gear', 'magic-item', 'potion', 'ring', 'rod', 'scroll',
    'staff', 'wand', 'weapon', 'wondrous-item',
}


def engine_catalogue(root):
    """Lookup keys for the shipped open reference catalogue, not executable rules."""
    result = defaultdict(list)
    if root is None:
        return result
    manifest = json.loads((root / 'manifest.json').read_text(encoding='utf-8'))
    if manifest.get('source') != 'srd-5.2.1':
        raise ValueError('expected the open engine SRD 5.2.1 catalogue')
    seen = set()
    for name in manifest['files']:
        if not re.fullmatch(r'[a-z-]+-[0-9]+\.json', name):
            raise ValueError('invalid engine catalogue filename')
        path = root / name
        if path.is_symlink():
            raise ValueError('engine catalogue cannot use linked files')
        for record in json.loads(path.read_text(encoding='utf-8')):
            record_id = record['id']
            if record.get('source') != 'srd-5.2.1' or record_id in seen:
                raise ValueError('invalid or duplicate engine catalogue ID')
            seen.add(record_id)
            category = record['category']
            if category not in ({'monster', 'spell'} | ITEM_CATEGORIES):
                continue  # Embedded summons and unknown types are never standalone candidates.
            key = ('item' if category in ITEM_CATEGORIES else category, norm(record['name']))
            result[key].append({
                'id': record_id, 'source': 'srd-5.2.1',
                'status': 'same_name_reference_only',
            })
    return result


class Inventory:
    def __init__(self, db, srd=None, *, dm=False, catalogue=None):
        paths = [p for p, in db.execute('SELECT path FROM files')]
        secret_roots = {p.split('/', 1)[0] for p in paths if p.endswith('/adventure.json')}
        self.entities = {}
        self.groups = defaultdict(list)
        self.srd = headings(srd)
        self.catalogue = engine_catalogue(catalogue)
        locations = defaultdict(list)
        for eid, kind, path, pointer, section in db.execute(
            'SELECT entity_id,kind,file,pointer,section FROM locations ORDER BY id'
        ):
            hidden = path.split('/', 1)[0] in secret_roots
            if not hidden or dm:
                locations[eid].append((kind, path, pointer, section, hidden))
        for eid, category, name, src, parent, name_key, source_key, parent_key in db.execute(
            'SELECT id,category,name,source,parent,name_key,source_key,parent_key FROM entities ORDER BY id'
        ):
            if eid not in locations:
                continue
            group = category, name_key, parent_key
            self.entities[eid] = (category, name, src, parent, source_key, group, locations[eid])
            self.groups[group].append(eid)

    def resolve(self, eid, *, details=False):
        cat, name, source, parent, source_key, group, loc = self.entities[eid]
        direct = [row for row in loc if row[0] == 'structured_record']
        candidates = [other for other in self.groups[group] if self.entities[other][4]]
        target = None
        if len(direct) > 1:
            status = 'duplicate_records'
        elif direct:
            status, target = 'exact_record', eid
        elif source_key:
            status = 'missing_named_record'
        elif len(candidates) > 1:
            status = 'ambiguous_source'
        elif len(candidates) == 1:
            candidate = candidates[0]
            records = [row for row in self.entities[candidate][-1] if row[0] == 'structured_record']
            if len(records) == 1:
                status, target = 'unique_source_candidate', candidate
            else:
                status = 'unspecified_without_record'
        else:
            status = 'unspecified_without_record'
        srd_parent = norm(parent.partition('|')[0]) if cat == 'subclass' else ''
        hints = sorted(self.srd.get((cat, group[1], srd_parent), ()))
        result = {
            'id': eid, 'category': cat, 'name': name, 'source': source or None,
            'parent': parent or None, 'status': status,
            'candidate_sources': sorted({self.entities[i][2] for i in candidates}),
            'target_id': target, 'compatibility': 'not_assessed',
            'mechanics': 'not_assessed',
            'engine_catalogue_candidates': sorted(
                self.catalogue.get((cat, group[1]), ()), key=lambda item: item['id']),
            'srd_heading_hints': [
                {'source': 'srd-5.2.1', 'headings': [chapter, title], 'status': 'heading_only'}
                for chapter, title in hints
            ],
        }
        if details and target is not None:
            result['record_pointers'] = [
                {'file': f, 'pointer': p, 'section': s or None, 'dm_only': hidden}
                for kind, f, p, s, hidden in self.entities[target][-1] if kind == 'structured_record'
            ]
        return result

    def summary(self):
        grouped = defaultdict(Counter)
        for eid, entry in self.entities.items():
            refs = sum(row[0] != 'structured_record' for row in entry[-1])
            if refs:
                result = self.resolve(eid)
                counts = grouped[entry[0]]
                counts['reference_keys'] += 1
                counts['reference_occurrences'] += refs
                counts[result['status']] += 1
                if result['srd_heading_hints']:
                    counts['keys_with_srd_heading_hint'] += 1
                if result['engine_catalogue_candidates']:
                    counts['keys_with_engine_candidate'] += 1
        totals = Counter()
        for counts in grouped.values():
            totals.update(counts)
        return {'totals': dict(totals), 'categories': dict(sorted(grouped.items()))}

    def item_audit(self):
        """Cross-check two sources of open evidence without substituting editions."""
        buckets = defaultdict(lambda: {'keys': 0, 'occurrences': 0})
        missing = defaultdict(lambda: {'keys': 0, 'occurrences': 0})
        for eid, entity in self.entities.items():
            if entity[0] != 'item':
                continue
            references = sum(row[0] != 'structured_record' for row in entity[-1])
            if not references:
                continue
            result = self.resolve(eid)
            headings, records = result['srd_heading_hints'], result['engine_catalogue_candidates']
            # Count exact-name matches; even both kinds of evidence are not edition equivalence.
            coverage = ('heading_and_catalogue' if records and headings else
                        'catalogue_only' if records else 'heading_only' if headings else 'neither')
            buckets[coverage]['keys'] += 1
            buckets[coverage]['occurrences'] += references
            if result['status'] == 'missing_named_record':
                missing[coverage]['keys'] += 1
                missing[coverage]['occurrences'] += references
        return {
            'scope': 'reference-bearing item keys, not distinct items',
            'open_evidence': dict(sorted(buckets.items())),
            'missing_named_source_by_open_evidence': dict(sorted(missing.items())),
            'edition_equivalence': 'not_assessed',
            'mechanics': 'not_assessed',
        }

    def lookup(self, category, name, source=None, *, details=False):
        return [self.resolve(eid, details=details) for eid, e in self.entities.items()
                if e[0] == category and e[5][1] == norm(name)
                and (source is None or e[4] == norm(source))]


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('inventory', type=Path, help='inventory.sqlite3 or Entity Inventory ZIP')
    p.add_argument('--srd', type=Path, help='optional srd.sqlite3 or SRD Index ZIP')
    p.add_argument('--no-engine-catalogue', action='store_true',
                   help='skip matching against this repository’s open SRD catalogue')
    p.add_argument('--dm', action='store_true', help='private use: include adventure records')
    mode = p.add_mutually_exclusive_group()
    mode.add_argument('--lookup', nargs=2, metavar=('TYPE', 'NAME'))
    mode.add_argument('--item-audit', action='store_true', help='count independent sources of open item evidence')
    p.add_argument('--source', help='optional explicit source code for lookup')
    args = p.parse_args()
    if args.item_audit and not args.srd:
        p.error('--item-audit requires --srd to check official headings')
    if args.source and not args.lookup:
        p.error('--source requires --lookup')
    with ExitStack() as stack:
        db = stack.enter_context(closing(database(args.inventory, 'inventory.sqlite3')))
        srd = stack.enter_context(closing(database(args.srd, 'srd.sqlite3'))) if args.srd else None
        catalogue = None if args.no_engine_catalogue else Path(__file__).resolve().parents[1] / 'data' / 'srd'
        resolver = Inventory(db, srd, dm=args.dm, catalogue=catalogue)
        value = (
            resolver.lookup(*args.lookup, args.source, details=args.dm)
            if args.lookup else resolver.item_audit() if args.item_audit else resolver.summary()
        )
    print(json.dumps(value, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
