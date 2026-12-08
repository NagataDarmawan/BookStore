# 📚 Dokumentasi API RBAC & Auth - BookStore API

Dokumentasi ini mencakup seluruh endpoint untuk **Authentication (Auth)** serta pengelolaan **Users**, **Roles**, dan **Permissions** (Role-Based Access Control) pada sistem **BookStore API** yang dibangun menggunakan NestJS, TypeORM, dan PostgreSQL.

**Base URL:** `http://localhost:3000`  
**Content-Type:** `application/json`

---

## 1. Struktur Relasi RBAC & Autentikasi

Alur otorisasi dan relasi entitas di dalam database PostgreSQL:

```text
[ users ] ──< [ user_roles ] >── [ roles ] ──< [ role_permissions ] >── [ permissions ]
```

* **Auth (`/auth`)**: Mengelola registrasi pengguna (dengan password ter-hash `scrypt` dari `node:crypto`), proses login yang langsung memuat daftar `roles` dan `permissions`, serta alur lupa/reset password.
* **Users (`/users`)**: Menyimpan data akun pengguna dengan `id` bertipe UUID v4 yang di-generate otomatis oleh PostgreSQL.
* **Roles (`/roles`)**: Menyimpan daftar peran pengguna (contoh: `admin`, `customer`, `kasir`).
* **Permissions (`/permissions`)**: Menyimpan daftar hak akses spesifik per modul/aksi (contoh: `books.create`, `books.update`, `orders.read`).
* **User Roles (`user_roles`)**: Tabel penghubung (*junction table*) antara `users` dan `roles`.
* **Role Permissions (`role_permissions`)**: Tabel penghubung (*junction table*) antara `roles` dan `permissions`.

---

## 2. Endpoint Authentication (`/auth`)

### 2.1 Registrasi Akun Baru (`Register`)

* **Method:** `POST`
* **Endpoint:** `/auth/register`
* **Deskripsi:** Mendaftarkan pengguna baru ke tabel `users` dengan hashing password otomatis (`salt:hash`).

**Request Body:**

```json
{
  "nama": "Admin Kedua",
  "email": "admin2@bookstore.com",
  "password": "password123",
  "confirmPassword": "password123",
  "phone": "081234567891",
  "alamat": "Jl. Merdeka No. 2"
}
```

**Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Data berhasil dibuat",
  "statusCode": 201,
  "data": {
    "message": "Registrasi berhasil",
    "data": {
      "id": "b7e2c1d4-5a6f-4b8c-9d0e-1f2a3b4c5d6e",
      "nama": "Admin Kedua",
      "email": "admin2@bookstore.com",
      "phone": "081234567891",
      "alamat": "Jl. Merdeka No. 2",
      "createdAt": "2026-12-08T00:50:00.000Z",
      "updatedAt": "2026-12-08T00:50:00.000Z",
      "deletedAt": null
    }
  }
}
```

---

### 2.2 Login Pengguna (`Login`)

* **Method:** `POST`
* **Endpoint:** `/auth/login`
* **Deskripsi:** Memverifikasi kredensial email dan password, lalu mengembalikan profil pengguna beserta array `roles` dan `permissions` yang dimiliki.

**Request Body:**

```json
{
  "email": "admin2@bookstore.com",
  "password": "password123"
}
```

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 200,
  "data": {
    "message": "Berhasil login",
    "data": {
      "user": {
        "id": "b7e2c1d4-5a6f-4b8c-9d0e-1f2a3b4c5d6e",
        "nama": "Admin Kedua",
        "email": "admin2@bookstore.com",
        "phone": "081234567891",
        "alamat": "Jl. Merdeka No. 2",
        "createdAt": "2026-12-08T00:50:00.000Z",
        "updatedAt": "2026-12-08T00:50:00.000Z",
        "deletedAt": null
      },
      "roles": [
        "admin"
      ],
      "permissions": [
        "books.create"
      ]
    }
  }
}
```

---

### 2.3 Lupa Password (`Forgot Password`)

* **Method:** `POST`
* **Endpoint:** `/auth/forgot-password`
* **Deskripsi:** Memverifikasi keberadaan email pengguna sebelum melakukan proses pembaruan password.

**Request Body:**

```json
{
  "email": "admin2@bookstore.com"
}
```

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 200,
  "data": {
    "message": "Permintaan reset password untuk admin2@bookstore.com berhasil diproses"
  }
}
```

---

### 2.4 Reset Password (`Reset Password`)

* **Method:** `POST`
* **Endpoint:** `/auth/reset-password`
* **Deskripsi:** Memperbarui password pengguna di database dengan hash baru.

**Request Body:**

```json
{
  "email": "admin2@bookstore.com",
  "newPassword": "passwordBaru123"
}
```

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 200,
  "data": {
    "message": "Password berhasil diperbarui"
  }
}
```

---

## 3. Endpoint Users (`/users`)

### 3.1 Membuat User Baru

* **Method:** `POST`
* **Endpoint:** `/users`
* **Deskripsi:** Membuat akun user baru secara langsung (admin). Kolom `id` (UUID v4), `createdAt`, dan `updatedAt` di-generate otomatis oleh database.

**Request Body:**

```json
{
  "nama": "Admin BookStore",
  "email": "admin@bookstore.com",
  "password": "password123",
  "phone": "081234567890",
  "alamat": "Jl. Merdeka No. 1"
}
```

**Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Data berhasil dibuat",
  "statusCode": 201,
  "data": {
    "message": "User berhasil dibuat",
    "data": {
      "id": "a3f9b2c1-4d5e-4f6a-8b9c-0d1e2f3a4b5c",
      "nama": "Admin BookStore",
      "email": "admin@bookstore.com",
      "password": "password123",
      "phone": "081234567890",
      "alamat": "Jl. Merdeka No. 1",
      "createdAt": "2026-12-08T00:35:00.000Z",
      "updatedAt": "2026-12-08T00:35:00.000Z",
      "deletedAt": null
    }
  }
}
```

### 3.2 Mengambil Semua Data User

* **Method:** `GET`
* **Endpoint:** `/users`

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "statusCode": 200,
  "data": {
    "message": "Berhasil mengambil semua data user",
    "data": [
      {
        "id": "a3f9b2c1-4d5e-4f6a-8b9c-0d1e2f3a4b5c",
        "nama": "Admin BookStore",
        "email": "admin@bookstore.com",
        "phone": "081234567890",
        "alamat": "Jl. Merdeka No. 1",
        "createdAt": "2026-12-08T00:35:00.000Z",
        "updatedAt": "2026-12-08T00:35:00.000Z",
        "deletedAt": null
      }
    ]
  }
}
```

### 3.3 Mengambil Detail User berdasarkan ID

* **Method:** `GET`
* **Endpoint:** `/users/:id`
* **Path Parameter:** `id` (UUID v4)

### 3.4 Memperbarui Data User

* **Method:** `PATCH`
* **Endpoint:** `/users/:id`
* **Path Parameter:** `id` (UUID v4)

**Request Body (Contoh Parsial):**

```json
{
  "nama": "Super Admin BookStore",
  "alamat": "Jl. Sudirman No. 10"
}
```

### 3.5 Menghapus User (Soft Delete)

* **Method:** `DELETE`
* **Endpoint:** `/users/:id`
* **Path Parameter:** `id` (UUID v4)
* **Response:** `204 No Content`

---

## 4. Endpoint Roles (`/roles`)

### 4.1 Membuat Role Baru

* **Method:** `POST`
* **Endpoint:** `/roles`

**Request Body:**

```json
{
  "name": "admin",
  "description": "Administrator dengan akses penuh ke sistem"
}
```

**Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Data berhasil dibuat",
  "statusCode": 201,
  "data": {
    "message": "Role berhasil dibuat",
    "data": {
      "id": "64228bf3-6f79-4e27-bc10-51be6fa79227",
      "name": "admin",
      "description": "Administrator dengan akses penuh ke sistem"
    }
  }
}
```

### 4.2 Mengambil Semua & Detail Role

* **Semua Role:** `GET /roles`
* **Detail Role:** `GET /roles/:id`

### 4.3 Memperbarui & Menghapus Role

* **Update Role:** `PATCH /roles/:id`
* **Hapus Role:** `DELETE /roles/:id` (`204 No Content`)

### 4.4 Menambahkan Role ke User (`Assign Role`)

* **Method:** `POST`
* **Endpoint:** `/roles/assign`
* **Deskripsi:** Menghubungkan `user_id` dengan `role_id` ke dalam tabel `user_roles`. Keduanya harus merupakan UUID yang valid dan sudah terdaftar di tabel masing-masing.

**Request Body:**

```json
{
  "user_id": "b7e2c1d4-5a6f-4b8c-9d0e-1f2a3b4c5d6e",
  "role_id": "64228bf3-6f79-4e27-bc10-51be6fa79227"
}
```

**Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Data berhasil dibuat",
  "statusCode": 201,
  "data": {
    "message": "Role berhasil ditambahkan ke user",
    "data": {
      "user_id": "b7e2c1d4-5a6f-4b8c-9d0e-1f2a3b4c5d6e",
      "role_id": "64228bf3-6f79-4e27-bc10-51be6fa79227"
    }
  }
}
```

### 4.5 Menambahkan Permission ke Role (`Assign Permission`)

* **Method:** `POST`
* **Endpoint:** `/roles/permissions` *(sesuaikan dengan path endpoint di `RolesController` kamu jika berbeda)*
* **Deskripsi:** Menghubungkan `role_id` dengan `permission_id` ke dalam tabel `role_permissions`.

**Request Body:**

```json
{
  "role_id": "64228bf3-6f79-4e27-bc10-51be6fa79227",
  "permission_id": "0f231b43-715c-49a4-b9d5-332a50e478ba"
}
```

---

## 5. Endpoint Permissions (`/permissions`)

### 5.1 Membuat Permission Baru

* **Method:** `POST`
* **Endpoint:** `/permissions`

**Request Body:**

```json
{
  "name": "books.create",
  "description": "Izin untuk menambahkan data buku baru"
}
```

**Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Data berhasil dibuat",
  "statusCode": 201,
  "data": {
    "message": "Permission berhasil dibuat",
    "data": {
      "id": "0f231b43-715c-49a4-b9d5-332a50e478ba",
      "name": "books.create",
      "description": "Izin untuk menambahkan data buku baru"
    }
  }
}
```

### 5.2 Mengambil Semua & Detail Permission

* **Semua Permission:** `GET /permissions`
* **Detail Permission:** `GET /permissions/:id`

### 5.3 Memperbarui & Menghapus Permission

* **Update Permission:** `PATCH /permissions/:id`
* **Hapus Permission:** `DELETE /permissions/:id` (`204 No Content`)

---

## 6. Kode Error Umum

| Status Code | Keterangan | Penyebab Umum |
| :--- | :--- | :--- |
| **`400 Bad Request`** | Validasi input gagal | Field wajib kosong, konfirmasi password tidak cocok, format email/UUID tidak valid, atau mengirim field asing yang tidak terdaftar di DTO. |
| **`401 Unauthorized`** | Autentikasi gagal | Email tidak ditemukan atau password salah saat melakukan `POST /auth/login`. |
| **`404 Not Found`** | Data tidak ditemukan | `user_id`, `role_id`, `permission_id`, atau email tidak ditemukan di database PostgreSQL. |
| **`409 Conflict`** | Duplikasi data unik | Email user atau nama role/permission sudah terdaftar sebelumnya. |