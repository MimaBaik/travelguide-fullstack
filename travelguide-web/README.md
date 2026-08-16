# TravelGuide Indonesia

Website panduan wisata Indonesia dibangun dengan React.js (Vite). Menampilkan destinasi wisata, penginapan, kuliner, dan artikel budaya di seluruh Indonesia.

## Fitur

- **Beranda** — hero section, kategori cepat, destinasi populer, penginapan, makanan favorit, dan artikel terbaru
- **Login** — form masuk dengan validasi frontend dan opsi login sosial (Google, Facebook, Apple)
- **Register** — form pendaftaran dengan validasi email, panjang password, dan konfirmasi password
- **Detail Destinasi** — galeri foto, tab informasi, fasilitas, peta lokasi, destinasi serupa, dan artikel terkait

## Teknologi

- React.js (Vite)
- React Router DOM
- Axios (siap diintegrasikan dengan backend Node.js/Express + MongoDB)
- React Icons
- CSS murni (tanpa Tailwind), responsive dengan Flexbox & CSS Grid

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Struktur Folder

```
src/
├── assets/          # aset statis
├── components/      # komponen reusable (Navbar, Footer, DestinationCard, dst.)
├── pages/           # Home, Login, Register, DestinationDetail
├── services/        # api.js, authService.js (axios, siap untuk backend)
├── data/            # dummy data (destinations, hotels, foods, articles)
├── styles/          # global.css, variables.css (design tokens)
├── App.jsx          # routing utama
└── main.jsx         # entry point
```

## Integrasi Backend

`src/services/api.js` sudah dikonfigurasi dengan base URL `http://localhost:5000/api`, siap dihubungkan ke backend Node.js/Express + MongoDB. Endpoint yang diharapkan:

- `POST /api/auth/login`
- `POST /api/auth/register`

## Palet Desain

- Primary Blue: `#1565C0`
- Dark Blue: `#0D47A1`
- Border radius: `14px`
- Font: Inter
