package com.umkm.pecellelequbro.controller;

import com.umkm.pecellelequbro.model.RiwayatStok;
import com.umkm.pecellelequbro.repository.RiwayatStokRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/riwayat-stok")
@CrossOrigin("*")
public class RiwayatStokController {

    @Autowired
    private RiwayatStokRepository riwayatStokRepository;

    @GetMapping
    public List<RiwayatStok> getAllRiwayat() {
        return riwayatStokRepository.findAllByOrderByTanggalDesc();
    }
}
