"""Buat js/data.js dan folder img/ dari hasil notebook.

Pemakaian: python buat_data.py <folder hasil_n100_...> <folder gambar>
"""
import json
import sys
from pathlib import Path

from PIL import Image

hasil, gambar = Path(sys.argv[1]), Path(sys.argv[2])
tujuan = Path(__file__).parent
(tujuan / "img").mkdir(exist_ok=True)


def baca(nama):
    return json.loads((hasil / nama).read_text(encoding="utf-8"))


def bulat(kotak):
    return kotak and [round(v, 1) for v in kotak]


baris = []
for d, jawaban, (s, o) in zip(baca("data.json"), baca("jawaban_qwen.json"), baca("deteksi_dino.json"), strict=True):
    with Image.open(gambar / f"{d['image_id']}.jpg") as im:
        lebar, tinggi = im.size
        im.convert("RGB").save(tujuan / "img" / f"{d['image_id']}.jpg", quality=80, optimize=True)
    baris.append({
        "id": d["image_id"], "w": lebar, "h": tinggi, "tanya": d["pertanyaan"],
        "subjek": d["subjek"], "objek": d["objek"], "asli": d["jawaban_asli"], "qwen": jawaban,
        "s": bulat(s), "o": bulat(o), "sGqa": d["kotak_subjek_gqa"], "oGqa": d["kotak_objek_gqa"],
    })

(tujuan / "js" / "data.js").write_text("const DATA = " + json.dumps(baris, indent=0) + "\n", encoding="utf-8")
print(len(baris), "data ditulis")
