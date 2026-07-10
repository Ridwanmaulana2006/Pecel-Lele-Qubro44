package com.umkm.pecellelequbro.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.umkm.pecellelequbro.exception.StokTidakMencukupiException;

@Entity
@Table(name = "bahan_baku")
@Getter
@Setter
public class BahanBaku extends BaseEntity {

    @Column(nullable = false, length = 100)
    private String nama;

    @Column(nullable = false)
    private Integer stok = 0;

    @Column(nullable = false, length = 20)
    private String satuan;

    // Method PBO untuk mengurangi stok dengan validasi exception handling
    public void kurangiStok(Integer jumlah) {
        if (this.stok < jumlah) {
            throw new StokTidakMencukupiException("Stok bahan baku " + this.nama + " tidak mencukupi. Sisa stok: " + this.stok);
        }
        this.stok -= jumlah;
    }

    public void tambahStok(Integer jumlah) {
        this.stok += jumlah;
    }

    @OneToMany(mappedBy = "bahanBaku", cascade = CascadeType.ALL, orphanRemoval = true)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private java.util.List<RiwayatStok> riwayatStoks;
}
