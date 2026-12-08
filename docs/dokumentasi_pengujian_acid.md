# Dokumentasi Pengujian Transaksi Database & ACID (NestJS + TypeORM)

Dokumentasi ini berisi langkah-langkah dan hasil pengujian penerapan transaksi database menggunakan prinsip **ACID** (*Atomicity, Consistency, Isolation, Durability*) pada endpoint `POST /orders` menggunakan `DataSource.transaction()` di NestJS dan PostgreSQL.

---

## 1. Persiapan Data Awal (Database)

Sebelum melakukan pengujian melalui Postman, siapkan data awal pada PostgreSQL dengan kondisi dua buku memiliki stok yang berbeda:
- **Buku A (`Pemrograman NestJS`)**: `stock = 10`
- **Buku B (`Database Fundamental`)**: `stock = 0`

```sql
-- 1. Data Customer
INSERT INTO customers (id, name, email, phone)
VALUES ('11111111-1111-4111-8111-111111111111', 'Budi Santoso', 'budi@mail.com', '08123456789');

-- 2. Data Category & Publisher
INSERT INTO categories (id, name) VALUES ('22222222-2222-4222-8222-222222222222', 'Pemrograman');
INSERT INTO publishers (id, name) VALUES ('33333333-3333-4333-8333-333333333333', 'Informatika');

-- 3. Data Buku (Stok 10 dan Stok 0)
INSERT INTO books (id, title, isbn, "publishedYear", "isAvailable", price, stock, category_id, publisher_id)
VALUES
  ('44444444-4444-4444-8444-444444444444', 'Pemrograman NestJS', 'ISBN-001', 2025, true, 100000, 10, '22222222-2222-4222-8222-222222222222', '33333333-3333-4333-8333-333333333333'),
  ('55555555-5555-4555-8555-555555555555', 'Database Fundamental', 'ISBN-002', 2025, true, 150000, 0, '22222222-2222-4222-8222-222222222222', '33333333-3333-4333-8333-333333333333');
```

### Query Reset Stok & Data Transaksi (Mengulang Pengujian)

Jika ingin mengembalikan stok buku ke kondisi awal setelah pengujian selesai:

```sql
-- Kembalikan stok Buku A (Pemrograman NestJS) menjadi 10
UPDATE books
SET stock = 10
WHERE id = '44444444-4444-4444-8444-444444444444';

-- Pastikan stok Buku B (Database Fundamental) tetap 0
UPDATE books
SET stock = 0
WHERE id = '55555555-5555-4555-8555-555555555555';

-- Cek hasil perubahan
SELECT id, title, price, stock FROM books;
```

### Query Pengecekan Kondisi Database (Sebelum & Sesudah Uji)

```sql
SELECT id, title, price, stock FROM books;
SELECT * FROM orders;
SELECT * FROM order_items;
SELECT * FROM payments;
```

---

## 2. Skenario Pengujian Endpoint (`POST /orders`)

**URL:** `http://localhost:3000/orders`  
**Method:** `POST`  
**Headers:** `Content-Type: application/json`

### Skenario 1: Pembelian Berhasil (`COMMIT` & `Durability`)

**Tujuan:** Memastikan seluruh operasi lintas tabel (`orders`, `order_items`, `books`, dan `payments`) tersimpan secara permanen ketika semua validasi terpenuhi.

**Request Body:**
```json
{
  "customerId": "11111111-1111-4111-8111-111111111111",
  "paymentMethod": "QRIS",
  "items": [
    {
      "bookId": "44444444-4444-4444-8444-444444444444",
      "quantity": 2
    }
  ]
}
```

**Hasil yang Diharapkan:**
- **HTTP Status:** `201 Created`
- **Database:**
  - 1 baris baru tersimpan di tabel `orders` dengan `total_amount = 200000.00`.
  - 1 baris baru tersimpan di tabel `order_items` dengan `quantity = 2`.
  - 1 baris baru tersimpan di tabel `payments`.
  - Stok buku `Pemrograman NestJS` pada tabel `books` berkurang dari `10` menjadi `8`.

---

### Skenario 2: Pembelian Melebihi Stok (`Consistency` & `ROLLBACK`)

**Tujuan:** Memastikan sistem menolak pembelian jika jumlah beli (`100`) melebihi stok yang tersedia (`8` atau `10`) sehingga stok tidak menjadi negatif.

**Request Body:**
```json
{
  "customerId": "11111111-1111-4111-8111-111111111111",
  "paymentMethod": "QRIS",
  "items": [
    {
      "bookId": "44444444-4444-4444-8444-444444444444",
      "quantity": 100
    }
  ]
}
```

**Hasil yang Diharapkan:**
- **HTTP Status:** `400 Bad Request`
- **Response Message:** `"Stok buku 'Pemrograman NestJS' tidak mencukupi (tersisa: 8)"`
- **Database:** Transaksi dibatalkan (`ROLLBACK`); tidak ada data baru pada `orders`, `order_items`, maupun `payments`, dan stok buku tetap `8`.

---

### Skenario 3: Salah Satu Buku Stoknya Habis dalam Multi-Item Order (`Atomicity` & `ROLLBACK`)

**Tujuan:** Membuktikan sifat *All or Nothing* (*Atomicity*) ketika item pertama berhasil mengurangi stok sementara item kedua gagal.

**Request Body:**
```json
{
  "customerId": "11111111-1111-4111-8111-111111111111",
  "paymentMethod": "QRIS",
  "items": [
    {
      "bookId": "44444444-4444-4444-8444-444444444444",
      "quantity": 2
    },
    {
      "bookId": "55555555-5555-4555-8555-555555555555",
      "quantity": 1
    }
  ]
}
```

**Hasil yang Diharapkan:**
- **HTTP Status:** `400 Bad Request`
- **Response Message:** `"Stok buku 'Database Fundamental' tidak mencukupi (tersisa: 0)"`
- **Database:** Seluruh perubahan dibatalkan (`ROLLBACK`); stok buku pertama (`Pemrograman NestJS`) kembali menjadi `8` (tidak berkurang menjadi `6`), dan tidak ada data order setengah jadi.

---

### Skenario 4: ID Buku Tidak Ditemukan (`Atomicity` & `ROLLBACK`)

**Tujuan:** Memastikan transaksi dibatalkan jika salah satu buku tidak terdaftar di database.

**Request Body:**
```json
{
  "customerId": "11111111-1111-4111-8111-111111111111",
  "paymentMethod": "QRIS",
  "items": [
    {
      "bookId": "44444444-4444-4444-8444-444444444444",
      "quantity": 1
    },
    {
      "bookId": "00000000-0000-4000-8000-000000000000",
      "quantity": 1
    }
  ]
}
```

**Hasil yang Diharapkan:**
- **HTTP Status:** `404 Not Found`
- **Database:** Seluruh transaksi di-`ROLLBACK`, tidak ada baris baru di tabel `orders`, `order_items`, maupun `payments`, serta stok buku pertama tetap utuh.

---

### Skenario 5: Validasi Input Jumlah Pembelian `0` atau Negatif (`Consistency`)

**Tujuan:** Memastikan DTO `ValidationPipe` menolak input yang melanggar aturan bisnis sebelum masuk ke transaksi database.

**Request Body:**
```json
{
  "customerId": "11111111-1111-4111-8111-111111111111",
  "items": [
    {
      "bookId": "44444444-4444-4444-8444-444444444444",
      "quantity": 0
    }
  ]
}
```

**Hasil yang Diharapkan:**
- **HTTP Status:** `400 Bad Request`
- **Response Message:** `"Jumlah buku minimal 1"`

---

## 3. Ringkasan Hasil Pengujian ACID

| No | Skenario Pengujian | Status HTTP | Hasil Database | Prinsip ACID yang Dibuktikan |
| :--- | :--- | :---: | :--- | :--- |
| 1 | Semua buku tersedia (`quantity <= stock`) | `201 Created` | `COMMIT`: Data `orders`, `order_items`, `payments` tersimpan & stok berkurang | **Atomicity & Durability** |
| 2 | Jumlah pembelian melebihi stok (`100 > 8`) | `400 Bad Request` | `ROLLBACK`: Stok tetap utuh, tidak ada data order masuk | **Consistency & Atomicity** |
| 3 | Buku 1 tersedia, Buku 2 stok habis (`0`) | `400 Bad Request` | `ROLLBACK`: Pengurangan stok Buku 1 dibatalkan, tidak ada order setengah jadi | **Atomicity** |
| 4 | Salah satu `bookId` tidak ditemukan | `404 Not Found` | `ROLLBACK`: Seluruh perubahan dibatalkan | **Atomicity** |
| 5 | Jumlah pembelian `0` atau negatif (`-1`) | `400 Bad Request` | Ditolak oleh `ValidationPipe` sebelum menyentuh database | **Consistency** |
| 6 | Dua pembeli membeli stok terakhir bersamaan | `201` & `400` | Atomic update (`stock >= :quantity`) mencegah *race condition* | **Isolation** |