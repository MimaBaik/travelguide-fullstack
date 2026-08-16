# TravelGuide API

Backend Node.js/Express + MongoDB untuk **TravelGuide Indonesia**.

## Fitur

- Autentikasi JWT (`register`, `login`, `me`)
- Password di-hash dengan bcrypt
- Endpoint read-only untuk destinasi, penginapan, kuliner, dan artikel (dari MongoDB)
- Seed script untuk mengisi data awal (memindahkan dummy data frontend ke database)
- CORS sudah dikonfigurasi untuk frontend Vite (`http://localhost:5173`)

## Instalasi

```bash
npm install
cp .env.example .env
```

Edit `.env` sesuai kebutuhan (terutama `MONGO_URI` jika tidak pakai MongoDB lokal default, dan `JWT_SECRET` untuk production).

Pastikan MongoDB sudah berjalan (lokal `mongod` atau MongoDB Atlas), lalu isi data awal:

```bash
npm run seed
```

Jalankan server:

```bash
npm run dev     # dengan nodemon, auto-restart
# atau
npm start       # production
```

Server berjalan di `http://localhost:5000`. Cek `GET /api/health` untuk memastikan API aktif.

## Endpoint

### Auth
| Method | Endpoint | Body | Keterangan |
|---|---|---|---|
| POST | `/api/auth/register` | `{ fullName, email, password }` | Daftar user baru, return `{ user, token }` |
| POST | `/api/auth/login` | `{ email, password }` | Login, return `{ user, token }` |
| GET  | `/api/auth/me` | — (Bearer token) | Data user yang sedang login |

### Konten (read-only)
| Method | Endpoint |
|---|---|
| GET | `/api/destinations` |
| GET | `/api/destinations/:id` |
| GET | `/api/hotels` |
| GET | `/api/hotels/:id` |
| GET | `/api/foods` |
| GET | `/api/foods/:id` |
| GET | `/api/articles` |
| GET | `/api/articles/:id` |

## Struktur Folder

```
src/
├── config/db.js           # koneksi MongoDB
├── models/                # User, Destination, Hotel, Food, Article
├── controllers/           # authController, contentController
├── routes/                # authRoutes, destinationRoutes, hotelRoutes, foodRoutes, articleRoutes
├── middleware/             # auth (JWT), errorHandler
├── seed/seed.js            # isi data awal ke MongoDB
├── app.js                  # setup Express + routes
└── server.js                # entry point
```

## Menghubungkan ke Frontend

Frontend (`travelguide-web`) sudah dikonfigurasi memanggil `http://localhost:5000/api` lewat `src/services/api.js` dan `src/services/authService.js`. Cukup jalankan backend ini bersamaan dengan `npm run dev` di folder frontend.
