# Panduan Setup OAuth

Dokumen ini berisi panduan langkah demi langkah untuk mendapatkan kredensial OAuth dari Google dan Facebook untuk digunakan dengan backend OAuth.

## Setup OAuth Google

### Langkah 1: Buat Project di Google Cloud Console

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Klik "Select a project" di bagian atas halaman
3. Klik "NEW PROJECT" di pojok kanan atas
4. Masukkan nama project (misalnya "My OAuth App")
5. Klik "CREATE"

### Langkah 2: Aktifkan Google OAuth API

1. Dari dashboard project, buka menu navigasi (hamburger menu) di kiri atas
2. Pilih "APIs & Services" > "Library"
3. Cari "Google OAuth API" atau "Google+ API"
4. Klik "ENABLE"

### Langkah 3: Konfigurasi OAuth Consent Screen

1. Dari menu "APIs & Services", pilih "OAuth consent screen"
2. Pilih tipe pengguna (User Type): "External" (untuk semua pengguna) atau "Internal" (hanya untuk pengguna dalam organisasi Anda)
3. Klik "CREATE"
4. Isi informasi yang diperlukan:
   - App name: Nama aplikasi Anda
   - User support email: Email untuk dukungan pengguna
   - Developer contact information: Email kontak developer
5. Klik "SAVE AND CONTINUE"
6. Di bagian "Scopes", tambahkan scope yang diperlukan:
   - `./auth/userinfo.email`
   - `./auth/userinfo.profile`
7. Klik "SAVE AND CONTINUE"
8. Di bagian "Test users", tambahkan email yang akan digunakan untuk testing (jika tipe pengguna adalah "External")
9. Klik "SAVE AND CONTINUE"
10. Review informasi dan klik "BACK TO DASHBOARD"

### Langkah 4: Buat Kredensial OAuth

1. Dari menu "APIs & Services", pilih "Credentials"
2. Klik "CREATE CREDENTIALS" dan pilih "OAuth client ID"
3. Pilih "Application type": "Web application"
4. Masukkan nama untuk client ID (misalnya "My OAuth Web Client")
5. Di bagian "Authorized JavaScript origins", tambahkan:
   - `http://localhost:5000`
   - `http://localhost:3000` (URL frontend Anda)
6. Di bagian "Authorized redirect URIs", tambahkan:
   - `http://localhost:5000/api/auth/google/callback`
7. Klik "CREATE"
8. Salin "Client ID" dan "Client Secret" yang muncul

### Langkah 5: Tambahkan Kredensial ke File .env

```
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

## Setup OAuth Facebook

### Langkah 1: Buat Aplikasi di Facebook Developers

1. Buka [Facebook Developers](https://developers.facebook.com/)
2. Klik "My Apps" di pojok kanan atas
3. Klik "Create App"
4. Pilih tipe aplikasi yang sesuai (misalnya "Consumer")
5. Masukkan nama aplikasi dan email kontak
6. Klik "Create App"

### Langkah 2: Tambahkan Produk Facebook Login

1. Di dashboard aplikasi, cari "Add Products to Your App"
2. Temukan "Facebook Login" dan klik "Set Up"
3. Pilih "Web" sebagai platform
4. Masukkan URL situs web Anda (misalnya `http://localhost:3000`)
5. Klik "Save"
6. Klik "Continue"
7. Lewati langkah-langkah berikutnya dengan mengklik "Next" sampai selesai

### Langkah 3: Konfigurasi Facebook Login

1. Di sidebar kiri, klik "Facebook Login" > "Settings"
2. Di bagian "Valid OAuth Redirect URIs", tambahkan:
   - `http://localhost:5000/api/auth/facebook/callback`
3. Klik "Save Changes"

### Langkah 4: Dapatkan Kredensial

1. Di sidebar kiri, klik "Settings" > "Basic"
2. Salin "App ID" dan "App Secret"

### Langkah 5: Tambahkan Kredensial ke File .env

```
FACEBOOK_APP_ID=your_app_id_here
FACEBOOK_APP_SECRET=your_app_secret_here
FACEBOOK_CALLBACK_URL=http://localhost:5000/api/auth/facebook/callback
```

## Catatan Penting

### Mode Development vs Production

- Untuk Google OAuth:
  - Aplikasi dalam mode development memiliki batasan jumlah pengguna (biasanya 100)
  - Untuk production, Anda perlu menyelesaikan proses verifikasi aplikasi

- Untuk Facebook OAuth:
  - Aplikasi dalam mode development hanya dapat diakses oleh admin, developer, dan tester
  - Untuk production, Anda perlu menyelesaikan proses review aplikasi

### Keamanan

- Jangan pernah menyimpan Client ID dan Client Secret di repositori publik
- Selalu gunakan file .env yang tidak di-commit ke repositori
- Untuk production, gunakan HTTPS untuk semua URL callback

### Troubleshooting

#### Masalah Umum Google OAuth

1. **Error: redirect_uri_mismatch**
   - Solusi: Pastikan URI redirect yang dikonfigurasi di Google Cloud Console sama persis dengan yang digunakan di aplikasi Anda

2. **Error: invalid_client**
   - Solusi: Periksa apakah Client ID dan Client Secret sudah benar

#### Masalah Umum Facebook OAuth

1. **Error: URL Blocked**
   - Solusi: Pastikan URL callback terdaftar di pengaturan Facebook Login

2. **Error: App Not Setup**
   - Solusi: Pastikan aplikasi Facebook Anda sudah dikonfigurasi dengan benar dan produk Facebook Login sudah ditambahkan

## Pengujian

### Pengujian Google OAuth

1. Buka aplikasi frontend Anda
2. Klik tombol "Login dengan Google"
3. Pilih akun Google yang ingin digunakan
4. Verifikasi bahwa Anda diarahkan kembali ke aplikasi dengan berhasil login

### Pengujian Facebook OAuth

1. Buka aplikasi frontend Anda
2. Klik tombol "Login dengan Facebook"
3. Masukkan kredensial Facebook Anda
4. Verifikasi bahwa Anda diarahkan kembali ke aplikasi dengan berhasil login

## Referensi

- [Dokumentasi Google OAuth](https://developers.google.com/identity/protocols/oauth2)
- [Dokumentasi Facebook Login](https://developers.facebook.com/docs/facebook-login/)
- [Dokumentasi Passport.js](http://www.passportjs.org/docs/)