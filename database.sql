-- Buat Database
CREATE DATABASE IF NOT EXISTS db_pecel_lele;
USE db_pecel_lele;

-- Drop tabel yang tidak dipakai lagi
DROP TABLE IF EXISTS detail_transaksi;
DROP TABLE IF EXISTS transaksi;
DROP TABLE IF EXISTS resep_produk;
DROP TABLE IF EXISTS produk;

-- Drop tabel saat inisialisasi agar bersih (Hati-hati, data akan hilang)
DROP TABLE IF EXISTS riwayat_stok;
DROP TABLE IF EXISTS bahan_baku;
DROP TABLE IF EXISTS users;

-- 1. Tabel Users
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Tabel Bahan Baku
CREATE TABLE bahan_baku (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    stok INT NOT NULL DEFAULT 0,
    satuan VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Tabel Riwayat Stok
CREATE TABLE riwayat_stok (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    bahan_baku_id BIGINT NOT NULL,
    jenis_transaksi VARCHAR(10) NOT NULL, -- 'MASUK' atau 'KELUAR'
    jumlah INT NOT NULL,
    keterangan VARCHAR(255),
    tanggal DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (bahan_baku_id) REFERENCES bahan_baku(id) ON DELETE CASCADE
);

-- ==========================================
-- INSERT DATA DUMMY AWAL
-- ==========================================

-- Insert Admin
INSERT INTO users (username, password, role) VALUES 
('admin', 'admin123', 'ADMIN');

-- Insert Bahan Baku
INSERT INTO bahan_baku (nama, stok, satuan) VALUES 
('Ikan Lele Segar', 100, 'Ekor'),
('Daging Ayam', 50, 'Potong'),
('Daging Bebek', 30, 'Potong'),
('Beras', 50000, 'Gram'),
('Teh Celup', 200, 'Pcs'),
('Gula Pasir', 10000, 'Gram'),
('Es Batu', 50, 'Kristal');

-- Insert Initial History
INSERT INTO riwayat_stok (bahan_baku_id, jenis_transaksi, jumlah, keterangan) VALUES 
(1, 'MASUK', 100, 'Stok Awal'),
(2, 'MASUK', 50, 'Stok Awal'),
(3, 'MASUK', 30, 'Stok Awal'),
(4, 'MASUK', 50000, 'Stok Awal'),
(5, 'MASUK', 200, 'Stok Awal'),
(6, 'MASUK', 10000, 'Stok Awal'),
(7, 'MASUK', 50, 'Stok Awal');
