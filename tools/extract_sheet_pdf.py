import argparse
import json
import re
from pathlib import Path
from pypdf import PdfReader


def extract(path):
    path = Path(path)
    if path.stat().st_size > 25_000_000:
        raise ValueError('PDF exceeds 25 MB')
    reader = PdfReader(path)
    if reader.is_encrypted or len(reader.pages) > 50:
        raise ValueError('Use an unlocked PDF with at most 50 pages')
    fields, conflicts = {}, []
    def put(name, value, page):
        if name is None or value is None:
            return
        name, value = " ".join(str(name).split()), str(value)
        if name in fields and fields[name] != value:
            conflicts.append({'field': name, 'value': value, 'page': page})
        else:
            fields[name] = value
    for name, obj in (reader.get_fields() or {}).items():
        put(name, obj.get('/V'), None)
    for number, page in enumerate(reader.pages, 1):
        for ref in (page.get('/Annots') or []):
            obj = ref.get_object()
            if obj.get('/Subtype') == '/Widget':
                parent = obj.get('/Parent')
                parent = parent.get_object() if parent else {}
                put(obj.get('/T', parent.get('/T')), obj.get('/V', parent.get('/V')), number)
    def integer(name):
        value = fields.get(name, '').strip()
        return int(value) if re.fullmatch(r'[+-]?\d+', value) else None
    abilities = dict(zip(('str','dex','con','int','wis','cha'), ('Strength','Dexterity','Constitution','Intelligence','Wisdom','Charisma')))
    attacks = []
    for i in range(1, 7):
        name = fields.get('Wpn Name' + ('' if i == 1 else ' ' + str(i)))
        if name:
            attacks.append({'name': name, 'hit': integer(f'Wpn{i} AtkBonus'), 'damage': fields.get(f'Wpn{i} Damage'), 'notes': fields.get(f'Wpn Notes {i}')})
    equipment = []
    attuned = [v for k,v in fields.items() if re.fullmatch(r'Attuned Name\d+',k) and v]
    for k in sorted((k for k in fields if re.fullmatch(r'Eq Name\d+', k)), key=lambda k:int(k[7:])):
        i=k[7:]; name=fields[k]
        if name:
            equipment.append({'row':int(i),'name':name,'qty':integer('Eq Qty'+i),'weight':fields.get('Eq Weight'+i),'attunementListed':name in attuned})
    repeated = sorted({r['name'] for r in equipment if sum(x['name']==r['name'] for x in equipment)>1})
    spells=[]
    for k in sorted((k for k in fields if re.fullmatch(r'spellName\d+',k)),key=lambda k:int(k[9:])):
        i=k[9:]
        if fields[k]:
            spells.append({'row':int(i),'name':fields[k],**{n:fields.get('spell'+suffix+i) for n,suffix in [('preparedMarker','Prepared'),('source','Source'),('saveHit','SaveHit'),('range','Range'),('castingTime','CastingTime'),('notes','Notes')]}})
    return {'kind':'ddb-pdf-review','readyForPlay':False,'fieldCount':len(fields),'pageCount':len(reader.pages),'conflicts':conflicts,'character':{'name':fields.get('CharacterName'),'classLevel':fields.get('CLASS LEVEL'),'species':fields.get('RACE'),'background':fields.get('BACKGROUND'),'progression':fields.get('EXPERIENCE POINTS'),'scores':{a:integer(a.upper()) for a in abilities},'saves':{a:integer('ST '+n) for a,n in abilities.items()},'ac':integer('AC'),'maxHp':integer('MaxHP'),'currentHp':integer('CurrentHP'),'tempHp':integer('TempHP'),'hitDiceTotal':fields.get('Total'),'hitDiceRemaining':fields.get('HD'),'initiative':integer('Init'),'proficiency':integer('ProfBonus'),'speed':fields.get('Speed'),'defenses':fields.get('Defenses'),'senses':fields.get('AdditionalSenses'),'currency':{c:integer(c) for c in ('CP','SP','EP','GP','PP')}},'attacks':attacks,'equipmentRows':equipment,'repeatedEquipmentNames':repeated,'attunedNames':attuned,'spells':spells,'slotHeaders':{k:v for k,v in fields.items() if k.startswith('spellSlotHeader') and v},'fields':fields,'pages':[p.extract_text() or '' for p in reader.pages],'reviewRequired':['Verify extracted fields and any conflicts against the sheet','Confirm current HP, remaining hit dice, slot expenditure and equipped status; blanks are not zero','Repeated item names may be duplicate export rows or distinct instances; do not sum automatically','Confirm prepared spells, spell-specific abilities and limited uses; O is not proof of preparation','Confirm progression mode, custom features and damage/attack ranges before activation']}

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description='Extract private D&D Beyond PDF review JSON locally')
    parser.add_argument('pdf')
    args=parser.parse_args()
    print(json.dumps(extract(args.pdf),ensure_ascii=False,indent=2))
