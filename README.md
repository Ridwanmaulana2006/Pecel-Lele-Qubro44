# Pecel Lele Qubro 44 - Web Inventory System

Proyek ini adalah sistem inventory berbasis web untuk UMKM "Pecel Lele Qubro 44" yang dibangun sebagai tugas mata kuliah **ADPL (Analisis dan Desain Perangkat Lunak)** dan **PBO (Pemrograman Berorientasi Objek)**.

## Konsep PBO yang Diterapkan:
- **Class & Object**: `Produk`, `BahanBaku`, `Transaksi`.
- **Encapsulation**: Atribut class diset `private` dan diakses melalui `getter/setter` (menggunakan Lombok).
- **Inheritance**: Model turunan dari abstract class `BaseEntity`.
- **Polymorphism**: Metode `kurangiStok()` dan validasinya di `BahanBaku`.
- **Exception Handling**: Custom exception `StokTidakMencukupiException`.
- **Method & Constructor**: Kalkulasi `hitungTotalHarga()` di class `Transaksi`.

## Persyaratan (Prerequisites)
- Java Development Kit (JDK) 17
- MySQL Server (XAMPP / MySQL Workbench)
- IDE Java (IntelliJ IDEA, Eclipse, atau NetBeans)
- Maven (terintegrasi di IDE)

## Langkah Menjalankan Project

### 1. Setup Database MySQL
1. Buka MySQL client Anda (misal: phpMyAdmin atau DBeaver).
2. Buat database baru bernama `db_pecel_lele`.
3. Buka file `database.sql` yang ada di root project ini.
4. Salin seluruh isi query SQL di dalam file tersebut.
5. Jalankan (Run/Execute) query tersebut untuk membuat tabel dan memasukkan data dummy awal.

### 2. Menjalankan di VS Code (Visual Studio Code)
1. Buka VS Code.
2. Pilih **File > Open Folder** dan pilih folder `pecel-lele-qubro`.
3. Pastikan Anda sudah menginstal ekstensi **Extension Pack for Java** dan **Spring Boot Extension Pack** di VS Code.
4. Tunggu beberapa saat hingga VS Code memuat project Maven (biasanya ada indikator *Syncing project* di pojok kanan bawah).
5. Konfigurasi Database (Opsional):
   Buka file `src/main/resources/application.properties` dan ubah konfigurasi password jika MySQL XAMPP Anda memiliki password.
6. Buka file utama: `src/main/java/com/umkm/pecellelequbro/PecelLeleQubroApplication.java`.
7. Tepat di atas tulisan `public static void main`, akan muncul tombol kecil bertuliskan **Run** dan **Debug**. Klik **Run**.
8. Tunggu hingga terminal di bawah menampilkan pesan "Started PecelLeleQubroApplication...".

### 3. Mengakses Aplikasi Web
1. Buka web browser (Chrome/Edge/Firefox).
2. Kunjungi alamat: **http://localhost:8080**
3. Anda akan diarahkan ke halaman login.
4. Gunakan kredensial berikut untuk login:
   - **Username:** admin
   - **Password:** admin123
5. Anda sekarang bisa mengakses Dashboard, mengelola Produk, Bahan Baku, dan melakukan simulasi Transaksi.

## Struktur Project
- `src/main/java/.../model/`: Berisi class entitas (PBO).
- `src/main/java/.../service/`: Berisi logika bisnis utama dan auto-deduct stok.
- `src/main/java/.../controller/`: Berisi REST API endpoint.
- `src/main/resources/static/`: Berisi frontend (HTML, CSS, JS).
- `ADPL_Dokumentasi.md`: Berisi Use Case, Activity Diagram, ERD, dan Class Diagram untuk kebutuhan Laporan.

---
**Dibuat untuk Tugas Akhir PBO & ADPL - Profesional & Terstruktur.**
