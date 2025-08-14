# Struktur Project Backend OAuth

Dokumen ini menjelaskan struktur project backend OAuth dengan Facebook dan Google.

## Struktur Folder dan File

```
backens-oauth/
├── config/
│   ├── db.js                # Konfigurasi koneksi MongoDB
│   └── passport.js          # Konfigurasi Passport.js untuk OAuth
├── docs/
│   ├── API_GUIDE.md         # Panduan API
│   ├── OAUTH_SETUP.md       # Panduan setup OAuth
│   └── PROJECT_STRUCTURE.md # Dokumen ini
├── examples/
│   └── frontend-integration.js # Contoh integrasi dengan frontend
├── middleware/
│   └── auth.js              # Middleware autentikasi dan otorisasi
├── models/
│   └── User.js              # Model User untuk MongoDB
├── routes/
│   ├── auth.js              # Route untuk autentikasi
│   └── users.js             # Route untuk manajemen pengguna
├── .env                     # File konfigurasi environment
├── .env.example            # Contoh file .env
├── .gitignore              # File untuk mengabaikan file/folder dalam git
├── package.json            # Konfigurasi npm dan dependensi
├── README.md               # Dokumentasi utama
└── server.js               # File utama aplikasi
```

## Penjelasan Komponen Utama

### 1. Config

- **db.js**: Berisi konfigurasi untuk koneksi ke database MongoDB menggunakan Mongoose.
- **passport.js**: Berisi konfigurasi Passport.js untuk strategi autentikasi Google dan Facebook OAuth.

### 2. Middleware

- **auth.js**: Berisi middleware untuk:
  - Memverifikasi token JWT (`protect`)
  - Membatasi akses berdasarkan peran pengguna (`authorize`)

### 3. Models

- **User.js**: Mendefinisikan skema MongoDB untuk model User, termasuk:
  - Informasi dasar (nama, email, password)
  - ID untuk OAuth (googleId, facebookId)
  - Provider autentikasi (local, google, facebook)
  - Peran pengguna (user, admin)

### 4. Routes

- **auth.js**: Berisi endpoint untuk autentikasi:
  - Register dan login dengan email/password
  - OAuth dengan Google dan Facebook
  - Mendapatkan data pengguna saat ini
  - Logout
- **users.js**: Berisi endpoint untuk manajemen pengguna (admin):
  - Mendapatkan semua pengguna
  - Mendapatkan, memperbarui, dan menghapus pengguna berdasarkan ID

### 5. Docs

- **API_GUIDE.md**: Dokumentasi lengkap tentang API dan cara menggunakannya.
- **OAUTH_SETUP.md**: Panduan untuk mendapatkan kredensial OAuth dari Google dan Facebook.
- **PROJECT_STRUCTURE.md**: Dokumen ini, menjelaskan struktur project.

### 6. Examples

- **frontend-integration.js**: Contoh kode untuk integrasi dengan frontend, termasuk:
  - Konfigurasi Axios
  - Komponen React untuk login
  - Penanganan callback OAuth
  - Protected routes

### 7. File Utama

- **server.js**: File utama yang menjalankan server Express, termasuk:
  - Konfigurasi middleware
  - Koneksi ke database
  - Setup Passport.js
  - Registrasi routes

## Alur Autentikasi

### 1. Autentikasi dengan Email dan Password

1. Pengguna mengirim request ke `/api/auth/register` atau `/api/auth/login`
2. Server memverifikasi kredensial
3. Jika valid, server membuat token JWT
4. Token dikirim ke client
5. Client menyimpan token dan menggunakannya untuk request selanjutnya

### 2. Autentikasi dengan OAuth (Google/Facebook)

1. Pengguna mengklik tombol "Login dengan Google/Facebook"
2. Client mengarahkan pengguna ke `/api/auth/google` atau `/api/auth/facebook`
3. Server mengarahkan pengguna ke halaman login Google/Facebook
4. Pengguna login di Google/Facebook
5. Google/Facebook mengarahkan kembali ke callback URL dengan kode
6. Server memverifikasi kode dan mendapatkan data pengguna
7. Server membuat atau memperbarui pengguna di database
8. Server membuat token JWT
9. Server mengarahkan pengguna ke frontend dengan token
10. Frontend menyimpan token dan menggunakannya untuk request selanjutnya

## Cara Menjalankan Project

### 1. Instalasi Dependensi

```bash
npm install
```

### 2. Konfigurasi Environment

Salin file `.env.example` ke `.env` dan isi dengan konfigurasi yang sesuai:

```bash
cp .env.example .env
```

### 3. Jalankan Server

```bash
# Mode development dengan nodemon
npm run dev

# Mode production
npm start
```

### 4. Akses API

Server akan berjalan di `http://localhost:5000` (atau port yang dikonfigurasi di `.env`).

## Pengujian API

Anda dapat menggunakan tools seperti Postman atau cURL untuk menguji API:

### Contoh Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Contoh Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Contoh Mendapatkan Data Pengguna Saat Ini

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer your_jwt_token_here"
```

## Deployment

### Persiapan untuk Production

1. Pastikan semua kredensial OAuth sudah dikonfigurasi untuk production
2. Ubah `NODE_ENV` menjadi `production` di file `.env`
3. Gunakan URL HTTPS untuk callback OAuth
4. Gunakan database MongoDB yang aman (misalnya MongoDB Atlas)

### Deployment ke Heroku

1. Buat aplikasi Heroku baru

```bash
heroku create your-app-name
```

2. Tambahkan konfigurasi environment

```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set GOOGLE_CLIENT_ID=your_google_client_id
heroku config:set GOOGLE_CLIENT_SECRET=your_google_client_secret
heroku config:set GOOGLE_CALLBACK_URL=https://your-app-name.herokuapp.com/api/auth/google/callback
heroku config:set FACEBOOK_APP_ID=your_facebook_app_id
heroku config:set FACEBOOK_APP_SECRET=your_facebook_app_secret
heroku config:set FACEBOOK_CALLBACK_URL=https://your-app-name.herokuapp.com/api/auth/facebook/callback
heroku config:set FRONTEND_URL=your_frontend_url
heroku config:set NODE_ENV=production
```

3. Deploy aplikasi

```bash
git push heroku main
```

## Kesimpulan

Project ini menyediakan backend yang lengkap untuk autentikasi dengan email/password dan OAuth (Google/Facebook). Struktur project dirancang untuk memudahkan pengembangan dan pemeliharaan, dengan pemisahan yang jelas antara konfigurasi, model, route, dan middleware.