# Panduan API Backend OAuth

Dokumen ini berisi panduan lengkap tentang cara menggunakan API backend OAuth dengan Facebook dan Google.

## Endpoint API

### Autentikasi

#### 1. Registrasi Pengguna

**Endpoint:** `POST /api/auth/register`

**Deskripsi:** Mendaftarkan pengguna baru dengan email dan password.

**Request Body:**

```json
{
  "name": "Nama Pengguna",
  "email": "user@example.com",
  "password": "password123"
}
```

**Response Sukses (200):**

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

**Response Error (400):**

```json
{
  "success": false,
  "error": "User already exists"
}
```

#### 2. Login Pengguna

**Endpoint:** `POST /api/auth/login`

**Deskripsi:** Login pengguna dengan email dan password.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response Sukses (200):**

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

**Response Error (400):**

```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

#### 3. Mendapatkan Data Pengguna Saat Ini

**Endpoint:** `GET /api/auth/me`

**Deskripsi:** Mendapatkan data pengguna yang sedang login.

**Headers:**

```
Authorization: Bearer jwt_token_here
```

**Response Sukses (200):**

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

**Response Error (401):**

```json
{
  "success": false,
  "error": "Not authorized, no token"
}
```

#### 4. Logout

**Endpoint:** `GET /api/auth/logout`

**Deskripsi:** Logout pengguna dan menghapus session.

**Response Sukses (200):**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### 5. OAuth dengan Google

**Endpoint:** `GET /api/auth/google`

**Deskripsi:** Mengarahkan pengguna ke halaman login Google.

**Alur:**
1. Frontend mengarahkan pengguna ke endpoint ini
2. Pengguna login di Google
3. Google mengarahkan kembali ke `/api/auth/google/callback`
4. Backend mengarahkan ke frontend dengan token JWT

#### 6. OAuth dengan Facebook

**Endpoint:** `GET /api/auth/facebook`

**Deskripsi:** Mengarahkan pengguna ke halaman login Facebook.

**Alur:**
1. Frontend mengarahkan pengguna ke endpoint ini
2. Pengguna login di Facebook
3. Facebook mengarahkan kembali ke `/api/auth/facebook/callback`
4. Backend mengarahkan ke frontend dengan token JWT

### Manajemen Pengguna (Admin)

#### 1. Mendapatkan Semua Pengguna

**Endpoint:** `GET /api/users`

**Deskripsi:** Mendapatkan daftar semua pengguna (hanya untuk admin).

**Headers:**

```
Authorization: Bearer jwt_token_here
```

**Response Sukses (200):**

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

**Response Error (403):**

```json
{
  "success": false,
  "error": "User role user is not authorized to access this resource"
}
```

#### 2. Mendapatkan Pengguna berdasarkan ID

**Endpoint:** `GET /api/users/:id`

**Deskripsi:** Mendapatkan data pengguna berdasarkan ID (hanya untuk admin).

**Headers:**

```
Authorization: Bearer jwt_token_here
```

**Response Sukses (200):**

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

**Response Error (404):**

```json
{
  "success": false,
  "error": "User not found"
}
```

#### 3. Memperbarui Pengguna

**Endpoint:** `PUT /api/users/:id`

**Deskripsi:** Memperbarui data pengguna berdasarkan ID (hanya untuk admin).

**Headers:**

```
Authorization: Bearer jwt_token_here
```

**Request Body:**

```json
{
  "name": "Nama Baru",
  "role": "admin"
}
```

**Response Sukses (200):**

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

**Response Error (404):**

```json
{
  "success": false,
  "error": "User not found"
}
```

#### 4. Menghapus Pengguna

**Endpoint:** `DELETE /api/users/:id`

**Deskripsi:** Menghapus pengguna berdasarkan ID (hanya untuk admin).

**Headers:**

```
Authorization: Bearer jwt_token_here
```

**Response Sukses (200):**

```json
{
  "success": true,
  "data": {}
}
```

**Response Error (404):**

```json
{
  "success": false,
  "error": "User not found"
}
```

## Integrasi dengan Frontend

### 1. Konfigurasi Axios

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Fungsi untuk menambahkan token ke header request
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }
};

// Cek apakah ada token di localStorage saat aplikasi dimulai
const token = localStorage.getItem('token');
if (token) {
  setAuthToken(token);
}
```

### 2. Implementasi Login dengan Email dan Password

```javascript
const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });
    
    // Simpan token di localStorage
    localStorage.setItem('token', response.data.token);
    
    // Set token di header Axios
    setAuthToken(response.data.token);
    
    return response.data.user;
  } catch (error) {
    throw error.response.data;
  }
};
```

### 3. Implementasi Login dengan Google dan Facebook

```html
<!-- Tombol Login dengan Google -->
<a href="http://localhost:5000/api/auth/google" class="btn-google">
  Login dengan Google
</a>

<!-- Tombol Login dengan Facebook -->
<a href="http://localhost:5000/api/auth/facebook" class="btn-facebook">
  Login dengan Facebook
</a>
```

### 4. Menangani Callback OAuth

```javascript
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OAuthCallback() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    
    if (token) {
      // Simpan token
      localStorage.setItem('token', token);
      
      // Set token di header Axios
      setAuthToken(token);
      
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

### 5. Implementasi Logout

```javascript
const logout = async () => {
  try {
    await axios.get(`${API_URL}/auth/logout`);
    
    // Hapus token dari localStorage
    localStorage.removeItem('token');
    
    // Hapus token dari header Axios
    setAuthToken(null);
    
    return true;
  } catch (error) {
    throw error.response.data;
  }
};
```

### 6. Mendapatkan Data Pengguna Saat Ini

```javascript
const getCurrentUser = async () => {
  try {
    const response = await axios.get(`${API_URL}/auth/me`);
    return response.data.data;
  } catch (error) {
    throw error.response.data;
  }
};
```

### 7. Implementasi Protected Route

```javascript
import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        // Cek apakah ada token
        const token = localStorage.getItem('token');
        
        if (!token) {
          setIsAuthenticated(false);
          return;
        }
        
        // Set token di header Axios
        setAuthToken(token);
        
        // Verifikasi token dengan mendapatkan data user
        await getCurrentUser();
        
        setIsAuthenticated(true);
      } catch (err) {
        // Token tidak valid
        localStorage.removeItem('token');
        setAuthToken(null);
        setIsAuthenticated(false);
      }
    };
    
    verifyAuth();
  }, []);
  
  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};
```

## Tips dan Praktik Terbaik

### Keamanan

1. **Selalu gunakan HTTPS** di production untuk melindungi data yang dikirim antara client dan server.
2. **Jangan menyimpan token JWT di localStorage** jika aplikasi Anda rentan terhadap serangan XSS. Pertimbangkan untuk menggunakan httpOnly cookie sebagai gantinya.
3. **Atur waktu kedaluwarsa token** yang sesuai dengan kebutuhan keamanan aplikasi Anda.
4. **Validasi semua input pengguna** di sisi server untuk mencegah injeksi dan serangan lainnya.

### Pengalaman Pengguna

1. **Tampilkan pesan loading** saat proses autentikasi sedang berlangsung.
2. **Berikan pesan error yang jelas** jika autentikasi gagal.
3. **Implementasikan auto-refresh token** untuk memperpanjang sesi pengguna tanpa meminta login ulang.
4. **Simpan URL asal** sebelum mengarahkan ke halaman login, sehingga pengguna dapat kembali ke halaman yang mereka kunjungi setelah login berhasil.

### Debugging

1. **Periksa header Authorization** saat terjadi masalah autentikasi.
2. **Periksa apakah token valid** dengan menggunakan tools seperti [jwt.io](https://jwt.io/).
3. **Periksa log server** untuk melihat error yang terjadi di sisi server.
4. **Gunakan browser developer tools** untuk memeriksa request dan response API.

## Troubleshooting

### Masalah Umum dan Solusinya

1. **Token tidak valid atau kedaluwarsa**
   - Solusi: Logout pengguna dan minta mereka login kembali.

2. **CORS error**
   - Solusi: Pastikan domain frontend Anda terdaftar di konfigurasi CORS di backend.

3. **Redirect URI tidak valid untuk OAuth**
   - Solusi: Pastikan URI callback yang terdaftar di Google Cloud Console atau Facebook Developers sama persis dengan yang dikonfigurasi di backend.

4. **Token tidak disimpan setelah OAuth berhasil**
   - Solusi: Periksa apakah halaman callback OAuth di frontend Anda mengambil token dari URL dan menyimpannya dengan benar.

5. **Pengguna tidak dapat mengakses rute yang dilindungi meskipun sudah login**
   - Solusi: Periksa apakah token disimpan dengan benar dan dikirim di header Authorization untuk setiap request.