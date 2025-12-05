# Mini Dashboard — Pemeriksaan Kelulusan Mahasiswa

Deskripsi
---------

Aplikasi web sederhana (HTML, CSS, JavaScript murni) untuk memeriksa kelulusan mahasiswa secara interaktif. Pengguna memasukkan nama dan nilai; aplikasi menilai lulus/tidak berdasarkan passing grade (default: 75), menampilkan hasil di tabel, dan menyimpan data ke localStorage.

Fitur Utama
-----------

- Input nama dan nilai secara dinamis.
- Validasi input:
  - Nama: angka tidak diperbolehkan (dicegah saat ketik, paste disanitasi, dan divalidasi ulang saat submit).
  - Nilai: harus angka antara 0–100.
- Penentuan status:
  - Lulus jika nilai ≥ passing grade (default 75).
  - Tidak Lulus jika nilai < passing grade.
- Tabel hasil menampilkan: nomor, nama, nilai, status.
- Tombol "Clear Data" untuk menghapus seluruh data (dengan konfirmasi).
- Persistensi sederhana via localStorage (data bertahan setelah refresh).
- UI: background pemandangan pegunungan (Unsplash) + gaya glassmorphism, responsif dan aksesibilitas dasar.

Instalasi & Menjalankan
-----------------------

1. Salin/unduh semua file ke satu folder:

   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md` (file ini)
2. Buka `index.html` di browser:

   - Klik dua kali `index.html` atau
   - Jalankan server lokal sederhana (opsional, direkomendasikan jika ada masalah CORS/asset):
     - Python 3: `python -m http.server 8000` lalu buka http://localhost:8000

Struktur Berkas
---------------

- `index.html` — markup halaman, form, dan tabel.
- `styles.css` — styling; glassmorphism, responsive layout, dan pesan error kecil.
- `script.js` — logika aplikasi:
  - Validasi input, pencegahan angka di nama,
  - Menyimpan/memuat dari localStorage (`mini-dashboard-students-v1`),
  - Render tabel dan statistik.
- `README.md` — petunjuk ini.

Penggunaan
----------

1. Isi "Nama Mahasiswa" (hanya huruf, spasi, '-' dan `'` disarankan; angka akan otomatis dihapus/dibatalkan).
2. Isi "Nilai" (0–100).
3. Klik tombol "Periksa" untuk menambahkan entry ke tabel.
4. Untuk menghapus semua data, klik "Clear Data" lalu konfirmasi.

Catatan Validasi Nama
---------------------

- Aplikasi mencegah input angka pada 3 lapis:
  1. mencegah ketik angka (keypress),
  2. menolak/menyaring angka ketika paste (paste handler),
  3. sanitasi pada event `input` untuk menutup celah IME/autocomplete.
- Jika nama mengandung angka saat submit, pengguna diberi peringatan dan submit dibatalkan.

Mengubah Passing Grade
----------------------

Untuk mengganti passing grade default (75), buka `script.js` dan ubah nilai pada baris:

```js
const PASSING_GRADE = 75;
```

Setelah itu reload halaman.

Penyimpanan (localStorage)
--------------------------

- Data disimpan di localStorage dengan key: `mini-dashboard-students-v1`.
- Untuk mereset, gunakan tombol "Clear Data" atau hapus item tersebut dari DevTools > Application > Local Storage.

Aksesibilitas & Performa
------------------------

- Label, aria-live, dan teks bantuan disertakan untuk meningkatkan aksesibilitas.
- Untuk mobile, properti `background-attachment: fixed` diganti menjadi `scroll` lewat media query untuk menghindari masalah performa di iOS.
- Untuk optimasi gambar background, pertimbangkan menggunakan responsive images (srcset/picture) atau teknik LQIP.

Ide Pengembangan Selanjutnya
----------------------------

Beberapa fitur yang bisa ditambahkan:

- Edit / hapus per baris,
- Ekspor CSV / impor data,
- Sorting / filtering atau paging untuk daftar panjang,
- Sinkronisasi ke backend (API) untuk multi-user / persistence server-side,
- Form validation yang lebih ketat (regex nama dengan dukungan aksen/Unicode).

Lisensi
-------

Proyek ini disediakan dengan lisensi MIT — gunakan dan modifikasi sesuka Anda. (Tambahkan file LICENSE jika diperlukan.)

Kredit
------

Background foto diambil dari Unsplash (ganti URL foto sesuai kebutuhan dan tambahkan kredit fotografer secara eksplisit bila perlu).

Kontak / Bantuan
----------------

Bila Anda ingin fitur tambahan (mis. edit per baris, ekspor CSV, atau aturan validasi nama yang lebih ketat), sebutkan perubahan yang diinginkan dan saya akan bantu implementasikan.
