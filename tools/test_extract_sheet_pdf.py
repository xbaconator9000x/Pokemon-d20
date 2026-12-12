"""Synthetic annotation-only export regression. No real player data."""
import tempfile
import unittest
from pathlib import Path
from pypdf import PdfWriter
from pypdf.generic import ArrayObject, DictionaryObject, NameObject, TextStringObject, NumberObject
from extract_sheet_pdf import extract


class ExportTests(unittest.TestCase):
    def test_annotation_only(self):
        with tempfile.TemporaryDirectory() as td:
            path = Path(td) / "fictional.pdf"
            writer = PdfWriter()
            page = writer.add_blank_page(width=612, height=792)
            refs = ArrayObject()
            values = {
                "CharacterName": "Fictional Test",
                "CLASS  LEVEL": "Fighter 2",
                "STR": "15", "ST Strength": "+4", "MaxHP": "20",
                "TempHP": "--", "Wpn Name": "Club",
                "Wpn1 AtkBonus": "+4", "Wpn1 Damage": "1d4+2 Bludgeoning",
                "Wpn Name 2": "Dagger",
                "Wpn2 AtkBonus  ": "+4", "Wpn2 Damage ": "1d4+2 Piercing",
                "Eq Name0": "Rope", "Eq Qty0": "1",
                "Eq Name1": "Rope", "Eq Qty1": "1",
                "Attuned Name1": "Rope",
                "spellName0": "Light", "spellPrepared0": "P",
                "spellSlotHeader1": "2 Slots OO",
            }
            for name, value in values.items():
                obj = DictionaryObject({
                    NameObject("/Type"): NameObject("/Annot"),
                    NameObject("/Subtype"): NameObject("/Widget"),
                    NameObject("/FT"): NameObject("/Tx"),
                    NameObject("/Rect"): ArrayObject([NumberObject(0), NumberObject(0), NumberObject(10), NumberObject(10)]),
                    NameObject("/T"): TextStringObject(name),
                    NameObject("/V"): TextStringObject(value),
                })
                refs.append(writer._add_object(obj))
            page[NameObject("/Annots")] = refs
            with path.open("wb") as fp:
                writer.write(fp)
            r = extract(path)
            self.assertEqual(r["character"]["classLevel"], "Fighter 2")
            self.assertEqual(r["character"]["scores"]["str"], 15)
            self.assertEqual(r["character"]["saves"]["str"], 4)
            self.assertIsNone(r["character"]["currentHp"])
            self.assertIsNone(r["character"]["tempHp"])
            self.assertEqual(r["attacks"][1]["hit"], 4)
            self.assertEqual(r["attacks"][1]["damage"], "1d4+2 Piercing")
            self.assertEqual(len(r["equipmentRows"]), 2)
            self.assertEqual(r["repeatedEquipmentNames"], ["Rope"])
            self.assertEqual(r["attunedNames"], ["Rope"])
            self.assertEqual(r["spells"][0]["preparedMarker"], "P")
            self.assertFalse(r["readyForPlay"])


if __name__ == "__main__":
    unittest.main()
