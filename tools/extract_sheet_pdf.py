"""Extract local PDF form fields and text for human review, not automatic stats.
Install pypdf locally: python -m pip install pypdf
Usage: python tools/extract_sheet_pdf.py character.pdf > character-review.json
Never commit the resulting private file.
"""
import argparse
import json
from pathlib import Path
from pypdf import PdfReader

def extract(path):
    path = Path(path)
    if path.stat().st_size > 25_000_000:
        raise ValueError("PDF exceeds 25 MB")
    reader = PdfReader(path)
    if reader.is_encrypted:
        raise ValueError("Export an unlocked copy of your own character sheet")
    if len(reader.pages) > 50:
        raise ValueError("PDF exceeds 50 pages")
    fields = {}
    for name, field in (reader.get_fields() or {}).items():
        value = field.get("/V")
        if value is not None:
            fields[str(name)] = str(value)
    pages = [page.extract_text() or "" for page in reader.pages]
    return {"kind": "ddb-pdf-review", "readyForPlay": False,
            "fields": fields, "pages": pages,
            "reviewRequired": ["Verify extracted values against rendered sheet",
                               "Complete canonical reviewed JSON; do not infer absent statistics"]}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf")
    args = parser.parse_args()
    print(json.dumps(extract(args.pdf), ensure_ascii=False, indent=2))
