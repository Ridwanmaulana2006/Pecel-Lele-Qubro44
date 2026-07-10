# Dokumentasi Analisis dan Desain Perangkat Lunak (ADPL)
**Proyek:** Sistem Inventory UMKM "Pecel Lele Qubro 44" Berbasis Web Menggunakan Java OOP

---

## 1. Use Case Diagram

Diagram ini menunjukkan interaksi pengguna (Admin) dengan sistem.

```mermaid
usecaseDiagram
    actor Admin
    
    rectangle "Sistem Inventory Pecel Lele Qubro 44" {
        usecase "Login" as UC1
        usecase "Melihat Dashboard" as UC2
        usecase "Kelola Produk (CRUD)" as UC3
        usecase "Kelola Bahan Baku (CRUD)" as UC4
        usecase "Proses Transaksi Penjualan" as UC5
        usecase "Melihat Riwayat Transaksi" as UC6
        usecase "Cetak Laporan Penjualan" as UC7
        usecase "Cetak Laporan Stok" as UC8
        usecase "Logout" as UC9
    }
    
    Admin --> UC1
    Admin --> UC2
    Admin --> UC3
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
    
    UC5 ..> UC4 : <<include>> (Otomatis potong stok)
```

---

## 2. Activity Diagram: Proses Transaksi Penjualan

Diagram ini menunjukkan alur kerja dari saat Admin memproses pesanan hingga stok bahan baku berkurang otomatis.

```mermaid
activityDiagram
    start
    :Admin Memilih Menu Transaksi;
    :Sistem Menampilkan Form Transaksi;
    :Admin Memilih Produk (Menu) dan Jumlah;
    :Sistem Memvalidasi Ketersediaan Stok Bahan Baku;
    if (Stok Cukup?) then (Ya)
        :Sistem Menghitung Total Harga;
        :Admin Mengkonfirmasi Pembayaran;
        :Sistem Menyimpan Data Transaksi;
        :Sistem Menyimpan Data Detail Transaksi;
        :Sistem Mengurangi Stok Bahan Baku (Auto-Deduct);
        :Transaksi Berhasil Disimpan;
    else (Tidak)
        :Sistem Menampilkan Pesan Error "Stok Tidak Cukup";
        :Batal Transaksi;
    endif
    stop
```

---

## 3. Entity Relationship Diagram (ERD)

Diagram ini menunjukkan relasi antar tabel di database `db_pecel_lele`.

```mermaid
erDiagram
    USERS {
        int id PK
        varchar username
        varchar password
        varchar role
    }
    
    PRODUK {
        int id PK
        varchar nama
        decimal harga
        varchar kategori
    }
    
    BAHAN_BAKU {
        int id PK
        varchar nama
        int stok
        varchar satuan
    }
    
    RESEP_PRODUK {
        int id PK
        int produk_id FK
        int bahan_baku_id FK
        int jumlah_butuh
    }
    
    TRANSAKSI {
        int id PK
        datetime tanggal
        decimal total_harga
        varchar status
    }
    
    DETAIL_TRANSAKSI {
        int id PK
        int transaksi_id FK
        int produk_id FK
        int jumlah
        decimal subtotal
    }
    
    PRODUK ||--o{ RESEP_PRODUK : "terdiri dari"
    BAHAN_BAKU ||--o{ RESEP_PRODUK : "dibutuhkan untuk"
    
    TRANSAKSI ||--|{ DETAIL_TRANSAKSI : "memiliki"
    PRODUK ||--o{ DETAIL_TRANSAKSI : "tercatat dalam"
```

---

## 4. Class Diagram (Desain PBO)

Class Diagram ini mencerminkan struktur Object-Oriented Programming (OOP) yang diimplementasikan dalam Backend Java (Spring Boot).
Konsep PBO yang diterapkan:
- **Inheritance**: Class `Produk`, `BahanBaku`, `Transaksi` mewarisi `BaseEntity` (id, createdAt, updatedAt).
- **Encapsulation**: Atribut bersifat private dan memiliki getter/setter.
- **Polymorphism**: Abstract method atau interface implementation pada layer service/laporan.

```mermaid
classDiagram
    class BaseEntity {
        - Long id
        - LocalDateTime createdAt
        - LocalDateTime updatedAt
        + getId() Long
        + setId(Long id)
    }

    class User {
        - String username
        - String password
        - String role
        + login() boolean
        + logout()
    }

    class Produk {
        - String nama
        - BigDecimal harga
        - String kategori
        - List~ResepProduk~ resep
        + hitungHarga() BigDecimal
    }

    class BahanBaku {
        - String nama
        - Integer stok
        - String satuan
        + kurangiStok(Integer jumlah)
        + tambahStok(Integer jumlah)
    }

    class ResepProduk {
        - Produk produk
        - BahanBaku bahanBaku
        - Integer jumlahButuh
    }

    class Transaksi {
        - LocalDateTime tanggal
        - BigDecimal totalHarga
        - String status
        - List~DetailTransaksi~ detailTransaksi
        + hitungTotal() BigDecimal
        + prosesTransaksi()
    }

    class DetailTransaksi {
        - Transaksi transaksi
        - Produk produk
        - Integer jumlah
        - BigDecimal subtotal
        + hitungSubtotal() BigDecimal
    }

    BaseEntity <|-- User
    BaseEntity <|-- Produk
    BaseEntity <|-- BahanBaku
    BaseEntity <|-- ResepProduk
    BaseEntity <|-- Transaksi
    BaseEntity <|-- DetailTransaksi

    Produk "1" *-- "0..*" ResepProduk
    BahanBaku "1" o-- "0..*" ResepProduk
    Transaksi "1" *-- "1..*" DetailTransaksi
    Produk "1" o-- "0..*" DetailTransaksi
```

> Diagram di atas dapat Anda screenshot dan dimasukkan ke dalam laporan tugas akhir / makalah ADPL Anda.
