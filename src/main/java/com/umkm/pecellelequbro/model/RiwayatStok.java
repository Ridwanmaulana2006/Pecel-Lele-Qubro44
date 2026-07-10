package com.umkm.pecellelequbro.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Entity
@Table(name = "riwayat_stok")
@Getter
@Setter
public class RiwayatStok {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "bahan_baku_id", nullable = false)
    private BahanBaku bahanBaku;

    @Column(name = "jenis_transaksi", nullable = false, length = 10)
    private String jenisTransaksi; // "MASUK" atau "KELUAR"

    @Column(nullable = false)
    private Integer jumlah;

    @Column(length = 255)
    private String keterangan;

    @Column(nullable = false, updatable = false)
    private LocalDateTime tanggal = LocalDateTime.now();
}
