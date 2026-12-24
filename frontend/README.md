# Kas Saku (Tugas 3 + Integrasi Tugas 5)

Aplikasi pencatat pemasukan dan pengeluaran dengan kalkulator bawaan. Ini lanjutan dari Tugas 2 (React Router + CSS Modules): seluruh antarmuka sekarang memakai komponen Material UI (MUI v7), dengan tema kustom dan tampilan responsif. Data transaksi sekarang diambil/disimpan lewat REST API Express dari Tugas 4 menggunakan autentikasi JWT.

## Menjalankan

```
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya http://localhost:5173).

Backend harus dijalankan lebih dulu dari folder Tugas 4. Salin `.env.example` menjadi `.env`, isi `JWT_SECRET`, lalu jalankan `npm install` dan `npm start`. Jika alamat backend berbeda, buat file `.env` di frontend dengan `VITE_API_URL=http://localhost:3000/api`.

Saat pertama dibuka, pilih **Daftar** untuk membuat akun demo. Setelah masuk, halaman melakukan `GET /api/transactions`; form transaksi melakukan `POST /api/transactions`; tombol hapus melakukan `DELETE /api/transactions/:id`. Kegagalan server, timeout, validasi, dan koneksi ditampilkan lewat pesan yang mudah dibaca.

## 1. Komponen Material UI yang dipakai

| Bagian aplikasi | Sebelumnya (Tugas 2) | Sekarang (Material UI) |
| --- | --- | --- |
| Header dan navigasi | `<header>` + `NavLink` + CSS Modules | `AppBar`, `Toolbar`, `Button` (sebagai NavLink), `IconButton`, `Menu`, `MenuItem`, `Tooltip` |
| Ringkasan saldo | `<section>` + `<dl>` | `Card`, `CardContent`, `Typography` |
| Form tambah transaksi | `<input>`, `<button>` biasa | `TextField` (dengan `InputAdornment` "Rp" dan pesan error per kolom), `ToggleButtonGroup` + `ToggleButton`, `Button` |
| Kalkulator | tombol `<button>` | `Button` (variant contained/outlined), `Paper`, `Typography` |
| Daftar transaksi | `<ul>` + `<li>` | `List`, `ListItem`, `ListItemButton`, `ListItemText`, `IconButton`, `Divider` |
| Filter riwayat | tombol segmen buatan sendiri | `ToggleButtonGroup` |
| Notifikasi simpan dan hapus | tidak ada | `Snackbar` + `Alert` |
| Konfirmasi hapus di halaman detail | `window.confirm` | `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions` |
| Detail transaksi | `<article>` | `Card`, `CardActions`, `Breadcrumbs`, `Link` |
| Halaman 404 | `<section>` | `Alert`, `Chip`, `Button` |
| Daftar rute di halaman Tentang | `<table>` | `Table`, `TableContainer`, `Paper` |

## 2. Kustomisasi tema

Semua ada di `src/theme.js` dan dipasang lewat `ThemeProvider` di `src/context/ColorModeContext.jsx`.

- Warna: palet terang dan gelap. `primary` biru, `success` hijau untuk pemasukan, `error` merah untuk pengeluaran, `background` dan `text` disesuaikan per mode.
- Tipografi: IBM Plex Sans untuk teks dan IBM Plex Mono untuk angka (nominal dan kalkulator), `button.textTransform` dimatikan.
- Bentuk: `shape.borderRadius` kecil (4px).
- Override komponen global: `MuiButton` (tanpa elevation), `MuiCard` (variant outlined), `MuiAppBar` (garis bawah, tanpa bayangan), `MuiToggleButton`.
- Mode gelap: tombol di AppBar, pilihan disimpan di localStorage. Kalau belum pernah memilih, mengikuti pengaturan sistem (`prefers-color-scheme`).
- `CssBaseline` dipakai sebagai reset, jadi file CSS Modules dari Tugas 2 tidak diperlukan lagi.

## 3. Responsif dan kenyamanan

- Layout memakai `Container`, CSS grid lewat `sx`, dan nilai responsif per breakpoint (`xs`, `sm`, `md`).
- Navigasi: tombol di AppBar mulai ukuran `sm`; di layar kecil berubah jadi ikon menu yang membuka `Menu`.
- Beranda: ringkasan saldo bertumpuk di HP dan berdampingan di layar lebar. Form dan kalkulator berdampingan di `md` ke atas, bertumpuk di bawahnya.
- Tombol "Pakai sebagai Nominal" menampilkan panah ke kiri (kalkulator di samping form) atau ke atas (kalkulator di bawah form).
- Filter riwayat dan tombol simpan melebar penuh di HP.
- Sudah dicek di lebar 390px, 820px, dan 1280px tanpa scroll horizontal.
- Aksesibilitas: label di setiap `TextField`, `aria-label` pada tombol ikon, `aria-labelledby` pada `Dialog`, kontras warna dijaga di kedua mode, fokus keyboard bawaan MUI.

## Rute (sama seperti Tugas 2)

| Path | Isi |
| --- | --- |
| `/` | Beranda: ringkasan, form, kalkulator, 5 transaksi terbaru |
| `/riwayat` | Semua transaksi, filter lewat `?jenis=income` atau `?jenis=expense` |
| `/transaksi/:id` | Detail transaksi (ID divalidasi, kalau salah tampil 404) |
| `/tentang` | Info aplikasi dan daftar rute |
| `*` | Halaman 404 |

Kalkulator bisa dipakai lewat keyboard (angka termasuk numpad, `+ - * /`, `Enter`, `Backspace`, `Esc`).

## Struktur

```
src/
  main.jsx                      provider: tema, router, transaksi
  theme.js                      palet, tipografi, override komponen
  context/
    ColorModeContext.jsx        ThemeProvider + mode terang/gelap
    TransactionsContext.jsx     state transaksi + localStorage
  components/                   Layout, Summary, TransactionForm, Calculator,
                                TransactionList, TransactionItem
  pages/                        Home, History, TransactionDetail, About, NotFound
```

## Dokumentasi penggunaan AI

Riwayat chat AI yang dipakai dilampirkan terpisah sesuai ketentuan tugas.
