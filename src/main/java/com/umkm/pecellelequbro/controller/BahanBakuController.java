package com.umkm.pecellelequbro.controller;

import com.umkm.pecellelequbro.model.BahanBaku;
import com.umkm.pecellelequbro.service.BahanBakuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bahanbaku")
@CrossOrigin("*")
public class BahanBakuController {

    @Autowired
    private BahanBakuService bahanBakuService;

    @GetMapping
    public List<BahanBaku> getAllBahanBaku() {
        return bahanBakuService.getAllBahanBaku();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BahanBaku> getBahanBakuById(@PathVariable Long id) {
        return ResponseEntity.ok(bahanBakuService.getBahanBakuById(id));
    }

    @PostMapping
    public BahanBaku createBahanBaku(@RequestBody BahanBaku bahanBaku) {
        return bahanBakuService.createBahanBaku(bahanBaku);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BahanBaku> updateBahanBaku(@PathVariable Long id, @RequestBody BahanBaku bahanBakuDetails) {
        return ResponseEntity.ok(bahanBakuService.updateBahanBaku(id, bahanBakuDetails));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBahanBaku(@PathVariable Long id) {
        bahanBakuService.deleteBahanBaku(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/masuk")
    public ResponseEntity<?> barangMasuk(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        try {
            Integer jumlah = Integer.parseInt(payload.get("jumlah").toString());
            String keterangan = payload.get("keterangan") != null ? payload.get("keterangan").toString() : "";
            BahanBaku updated = bahanBakuService.prosesBarangMasuk(id, jumlah, keterangan);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/{id}/keluar")
    public ResponseEntity<?> barangKeluar(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        try {
            Integer jumlah = Integer.parseInt(payload.get("jumlah").toString());
            String keterangan = payload.get("keterangan") != null ? payload.get("keterangan").toString() : "";
            BahanBaku updated = bahanBakuService.prosesBarangKeluar(id, jumlah, keterangan);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
