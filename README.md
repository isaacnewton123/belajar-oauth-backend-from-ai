# Backend OAuth dengan Facebook dan Google

Backend API untuk autentikasi menggunakan OAuth dengan Facebook dan Google, dibangun dengan Node.js, Express, dan MongoDB.

## Fitur

- Autentikasi dengan email dan password
- Autentikasi OAuth dengan Google
- Autentikasi OAuth dengan Facebook
- Manajemen pengguna (admin)
- Proteksi rute dengan JWT
- Otorisasi berbasis peran (role-based authorization)

## Teknologi yang Digunakan

- Node.js
- Express.js
- MongoDB dengan Mongoose
- Passport.js untuk OAuth
- JWT untuk autentikasi
- bcrypt untuk hashing password

## Prasyarat

- Node.js (versi 14 atau lebih baru)
- MongoDB (lokal atau cloud)
- Akun Developer Facebook untuk OAuth
- Akun Google Cloud Platform untuk OAuth

## Instalasi

1. Clone repositori ini

```bash
git clone <repository-url>
cd backens-oauth
```

2. Install dependensi

```bash
npm install
```

3. Salin file .env.example ke .env dan isi dengan konfigurasi Anda

```bash
cp .env.example .env
```

4. Isi file .env dengan kredensial dan konfigurasi yang sesuai

```
# Konfigurasi Server
PORT=5000
NODE_ENV=development

# Konfigurasi MongoDB
MONGODB_URI=mongodb://localhost:27017/oauth-db

# JWT Secret
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# Facebook OAuth
FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/api/auth/facebook/callback

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

5. Jalankan server

```bash
# Mode development dengan nodemon
npm run dev

# Mode production
npm start
```

## Mendapatkan Kredensial OAuth

### Google OAuth

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang sudah ada
3. Buka "APIs & Services" > "Credentials"
4. Klik "Create Credentials" > "OAuth client ID"
5. Pilih "Web application" sebagai Application type
6. Tambahkan URL berikut ke "Authorized JavaScript origins":
   - `http://localhost:5000`
   - `http://localhost:3000` (URL frontend Anda)
7. Tambahkan URL berikut ke "Authorized redirect URIs":
   - `http://localhost:5000/api/auth/google/callback`
8. Klik "Create"
9. Salin "Client ID" dan "Client Secret" ke file .env Anda

### Facebook OAuth

1. Buka [Facebook Developers](https://developers.facebook.com/)
2. Klik "My Apps" > "Create App"
3. Pilih tipe aplikasi yang sesuai (misalnya "Consumer")
4. Isi informasi yang diperlukan dan klik "Create App"
5. Di dashboard aplikasi, tambahkan produk "Facebook Login"
6. Di pengaturan Facebook Login, tambahkan URL berikut ke "Valid OAuth Redirect URIs":
   - `http://localhost:5000/api/auth/facebook/callback`
7. Simpan perubahan
8. Salin "App ID" dan "App Secret" ke file .env Anda

## Struktur API

### Autentikasi

#### Registrasi Pengguna

```
POST /api/auth/register
```

Body:

```json
{
  "name": "Nama Pengguna",
  "email": "user@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "Nama Pengguna",
    "email": "user@example.com",
    "avatar": null,
    "provider": "local",
    "role": "user"
  }
}
```

#### Login Pengguna

```
POST /api/auth/login
```

Body:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "Nama Pengguna",
    "email": "user@example.com",
    "avatar": null,
    "provider": "local",
    "role": "user"
  }
}
```

#### Mendapatkan Data Pengguna Saat Ini

```
GET /api/auth/me
```

Headers:

```
Authorization: Bearer jwt_token_here
```

Response:

```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "Nama Pengguna",
    "email": "user@example.com",
    "avatar": null,
    "provider": "local",
    "role": "user",
    "createdAt": "2023-08-15T12:00:00.000Z"
  }
}
```

#### Logout

```
GET /api/auth/logout
```

Response:

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### OAuth dengan Google

```
GET /api/auth/google
```

Ini akan mengarahkan pengguna ke halaman login Google.

#### OAuth dengan Facebook

```
GET /api/auth/facebook
```

Ini akan mengarahkan pengguna ke halaman login Facebook.

### Manajemen Pengguna (Admin)

#### Mendapatkan Semua Pengguna

```
GET /api/users
```

Headers:

```
Authorization: Bearer jwt_token_here
```

Response:

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "user_id_1",
      "name": "Pengguna 1",
      "email": "user1@example.com",
      "avatar": null,
      "provider": "local",
      "role": "user",
      "createdAt": "2023-08-15T12:00:00.000Z"
    },
    {
      "id": "user_id_2",
      "name": "Pengguna 2",
      "email": "user2@example.com",
      "avatar": "https://example.com/avatar.jpg",
      "provider": "google",
      "role": "user",
      "createdAt": "2023-08-16T12:00:00.000Z"
    }
  ]
}
```

#### Mendapatkan Pengguna berdasarkan ID

```
GET /api/users/:id
```

Headers:

```
Authorization: Bearer jwt_token_here
```

Response:

```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "Nama Pengguna",
    "email": "user@example.com",
    "avatar": null,
    "provider": "local",
    "role": "user",
    "createdAt": "2023-08-15T12:00:00.000Z"
  }
}
```

#### Memperbarui Pengguna

```
PUT /api/users/:id
```

Headers:

```
Authorization: Bearer jwt_token_here
```

Body:

```json
{
  "name": "Nama Baru",
  "role": "admin"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "Nama Baru",
    "email": "user@example.com",
    "avatar": null,
    "provider": "local",
    "role": "admin",
    "createdAt": "2023-08-15T12:00:00.000Z"
  }
}
```

#### Menghapus Pengguna

```
DELETE /api/users/:id
```

Headers:

```
Authorization: Bearer jwt_token_here
```

Response:

```json
{
  "success": true,
  "data": {}
}
```

## Integrasi dengan Frontend

### Menyimpan Token

Setelah login berhasil, simpan token JWT di localStorage atau httpOnly cookie:

```javascript
// Contoh dengan localStorage
localStorage.setItem('token', response.data.token);
```

### Menambahkan Token ke Header Request

```javascript
// Contoh dengan axios
import axios from 'axios';

const token = localStorage.getItem('token');

axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
```

### Menangani Callback OAuth

Setelah autentikasi OAuth berhasil, pengguna akan diarahkan ke:

```
{FRONTEND_URL}/oauth-success?token={JWT_TOKEN}
```

Di halaman ini, Anda perlu mengambil token dari URL dan menyimpannya:

```javascript
// Contoh React dengan react-router
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OAuthSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    
    if (token) {
      // Simpan token
      localStorage.setItem('token', token);
      
      // Redirect ke halaman dashboard
      navigate('/dashboard');
    } else {
      // Redirect ke halaman login jika tidak ada token
      navigate('/login');
    }
  }, [location, navigate]);

  return <div>Processing authentication...</div>;
}
```

## Keamanan

- Semua password di-hash menggunakan bcrypt
- Autentikasi menggunakan JWT dengan expiry time
- CORS dikonfigurasi untuk membatasi akses dari domain yang diizinkan
- Otorisasi berbasis peran untuk membatasi akses ke endpoint tertentu

## Lisensi

MIT