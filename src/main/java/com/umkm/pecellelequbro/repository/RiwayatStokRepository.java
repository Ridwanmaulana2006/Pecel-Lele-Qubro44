package com.umkm.pecellelequbro.repository;

import com.umkm.pecellelequbro.model.RiwayatStok;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RiwayatStokRepository extends JpaRepository<RiwayatStok, Long> {
    List<RiwayatStok> findByBahanBakuIdOrderByTanggalDesc(Long bahanBakuId);
    List<RiwayatStok> findAllByOrderByTanggalDesc();
}
