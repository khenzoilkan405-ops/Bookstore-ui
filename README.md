# bookstore-ui

Front-end mini project — React + Vite + Tailwind CSS.
Menampilkan daftar buku dari state lokal (`useState`), dengan fitur tambah,
edit, dan hapus buku (masing-masing lewat modal pop-up).

## Struktur Data Buku

```js
{
  id: 1,
  title: "Laskar Pelangi",
  author: "Andrea Hirata",
  year: 2005,
  price: 85000,
}
```

## Struktur Folder

```
bookstore-ui/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx              # state utama & logika tambah/edit/hapus
    ├── index.css
    ├── data/
    │   └── initialBooks.js  # data dummy awal
    ├── utils/
    │   └── formatRupiah.js  # helper format harga ke Rupiah
    └── components/
        ├── BookList.jsx
        ├── BookCard.jsx
        ├── Modal.jsx             # wrapper modal generik
        ├── BookFormModal.jsx     # form tambah & edit
        └── ConfirmDeleteModal.jsx
```

## Cara Menjalankan

1. Pastikan Node.js sudah terinstall.
2. Install dependency:

   ```bash
   npm install
   ```

3. Jalankan development server:

   ```bash
   npm run dev
   ```

4. Buka URL yang muncul di terminal (biasanya `http://localhost:5173`).

## Fitur yang Sudah Diimplementasikan

- [x] Main page menampilkan buku dalam grid card, responsif (1/2/3 kolom).
- [x] Harga ditampilkan dalam format Rupiah (`Rp 85.000`) via `formatRupiah`.
- [x] Tombol "+ Tambah Buku" membuka modal form kosong.
- [x] Tombol "Edit" membuka modal form yang sudah terisi data lama.
- [x] Tombol "Hapus" membuka modal konfirmasi ("Apakah kamu yakin ingin
      menghapus buku ...?") dengan pilihan "Ya, Hapus" / "Batal".
- [x] Validasi sederhana di form (judul, penulis, tahun, harga wajib diisi).
- [x] Empty state saat daftar buku kosong.

## Yang Perlu Dikerjakan Berikutnya

- Menghubungkan ke backend `bookstore-api` (Express.js) — ganti `useState`
  dummy dengan `fetch`/`axios` ke endpoint API, tambahkan `useEffect` untuk
  load data awal.
- Opsional: loading state & error handling saat request ke API.

## Pembagian Kerja (isi berdua)

| Anggota | Bagian yang dikerjakan |
|---|---|
| Anggota 1 | |
| Anggota 2 | |
# Bookstore-ui
