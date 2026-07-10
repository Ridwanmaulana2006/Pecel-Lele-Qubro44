package com.umkm.pecellelequbro.service;

import com.umkm.pecellelequbro.repository.BahanBakuRepository;
import com.umkm.pecellelequbro.repository.RiwayatStokRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    @Autowired
    private BahanBakuRepository bahanBakuRepository;

    @Autowired
    private RiwayatStokRepository riwayatStokRepository;

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalBahanBaku", bahanBakuRepository.count());
        stats.put("totalRiwayat", riwayatStokRepository.count());
        return stats;
    }
}
