# Memeriksa Jawaban Kiri–Kanan Vision-Language Model

Dina Al Fatihah Nur Fauziah - 251012000067 (S-2 Magister Teknik Informatika Universitas Pamulang)

UAS Computer Vision

Website hasil proyek: jawaban kiri/kanan dari Qwen2.5-VL-3B diperiksa memakai posisi objek dari Grounding DINO.

**Website:** https://dinaalnf.github.io/verifikasi-relasi-spasial-vlm/

## Struktur

```
index.html      halaman website
css/style.css   tampilan
js/data.js      hasil uji 100 pertanyaan
js/logika.js    aturan verifikasi, sama dengan notebook
js/app.js       halaman dan demo
js/slide.js     slide presentasi
img/            100 gambar dari dataset
notebook/       notebook eksperimen (Google Colab)
buat_data.py    membuat js/data.js dan img/ dari hasil notebook
```

## Membuka website di laptop

Buka `index.html` di browser. Tidak perlu instalasi atau server.

Tombol **Presentasi** membuka 14 slide berbahasa Inggris dengan isi dan urutan yang sama seperti file PowerPoint. Kontrol: panah kiri/kanan, spasi, Page Up/Page Down, Home, End, F untuk layar penuh, Esc untuk keluar.

Jawaban model di halaman Demo sudah dihitung sebelumnya di notebook. Yang dihitung di browser adalah tahap verifikasinya.

## Memperbarui hasil

Setelah notebook dijalankan ulang, unduh folder hasil dan folder gambar dari Google Drive, lalu:

```
pip install pillow
python buat_data.py <folder hasil_n100_...> <folder gambar>
```

Angka hasil di website dihitung dari `js/data.js`, jadi ikut berubah. Kalimat penjelasannya perlu dibaca ulang.

## Sumber data

GQA dan Visual Genome, lisensi CC BY 4.0.
