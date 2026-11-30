# Belajar Web Interaktif - Kelas X SMK

Materi HTML, CSS (sampai layout responsif), dan JavaScript dalam beberapa file.

## Struktur folder

```
belajar-web-kelas-x/
|-- index.html            Beranda
|-- halaman/
|   |-- html.html         Materi HTML + lab
|   |-- css.html          Materi CSS + lab
|   |-- js.html           Materi JavaScript + lab
|   `-- kuis.html         Kuis 25 soal acak
|-- css/
|   `-- style.css         Seluruh tampilan (responsif)
`-- js/
    |-- main.js           Tema gelap/terang dan penanda materi selesai
    |-- lab-html.js       Editor HTML dan checklist langkah
    |-- lab-css.js        Lab box model, flexbox, layout responsif
    |-- lab-js.js         Editor JavaScript
    |-- soal.js           Bank soal (tambah soal di sini)
    `-- kuis.js           Logika kuis: acak 25 soal dari bank
```

## Cara memakai

1. Ekstrak folder, lalu buka `index.html` dengan klik dua kali (tidak perlu internet atau server).
2. Pindah materi lewat menu di samping (atau di atas pada HP), atau tombol Sebelumnya dan Selanjutnya.
3. Untuk menambah soal kuis, buka `js/soal.js` dan tambahkan satu baris dengan format `pertanyaan|jawaban benar|salah 1|salah 2|salah 3`.
