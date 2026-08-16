# TravelGuide Indonesia — Full Stack

Project ini berisi dua folder terpisah:

- **`travelguide-web/`** — Frontend React.js (Vite)
- **`travelguide-api/`** — Backend Node.js/Express + MongoDB

## Cara Menjalankan

### 1. Backend

```bash
cd travelguide-api
npm install
cp .env.example .env
# pastikan MongoDB sudah berjalan (lokal atau Atlas), lalu:
npm run seed      # isi data awal ke MongoDB
npm run dev        # jalankan server di http://localhost:5000
```

### 2. Frontend

Buka terminal baru:

```bash
cd travelguide-web
npm install
npm run dev         # jalankan di http://localhost:5173
```

Frontend otomatis terhubung ke backend lewat `http://localhost:5000/api`.

## Detail Lengkap

Lihat `README.md` di masing-masing folder (`travelguide-web/README.md` dan `travelguide-api/README.md`) untuk struktur folder, daftar endpoint, dan detail lainnya.
