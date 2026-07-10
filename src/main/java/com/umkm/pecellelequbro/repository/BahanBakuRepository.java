package com.umkm.pecellelequbro.repository;

import com.umkm.pecellelequbro.model.BahanBaku;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BahanBakuRepository extends JpaRepository<BahanBaku, Long> {
}
