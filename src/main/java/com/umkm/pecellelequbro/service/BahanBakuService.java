package com.umkm.pecellelequbro.service;

import com.umkm.pecellelequbro.exception.ResourceNotFoundException;
import com.umkm.pecellelequbro.model.BahanBaku;
import com.umkm.pecellelequbro.model.RiwayatStok;
import com.umkm.pecellelequbro.repository.BahanBakuRepository;
import com.umkm.pecellelequbro.repository.RiwayatStokRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BahanBakuService {

    @Autowired
    private BahanBakuRepository bahanBakuRepository;

    @Autowired
    private RiwayatStokRepository riwayatStokRepository;

    public List<BahanBaku> getAllBahanBaku() {
        return bahanBakuRepository.findAll();
    }

    public BahanBaku getBahanBakuById(Long id) {
        return bahanBakuRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bahan baku dengan id " + id + " tidak ditemukan"));
    }

    @Transactional
    public BahanBaku createBahanBaku(BahanBaku bahanBaku) {
        BahanBaku saved = bahanBakuRepository.save(bahanBaku);
        if (saved.getStok() > 0) {
            catatRiwayat(saved, "MASUK", saved.getStok(), "Stok Awal");
        }
        return saved;
    }

    public BahanBaku updateBahanBaku(Long id, BahanBaku bahanBakuDetails) {
        BahanBaku bahanBaku = getBahanBakuById(id);
        bahanBaku.setNama(bahanBakuDetails.getNama());
        bahanBaku.setSatuan(bahanBakuDetails.getSatuan());
        // Jangan update stok secara langsung dari sini, gunakan masuk/keluar
        return bahanBakuRepository.save(bahanBaku);
    }

    public void deleteBahanBaku(Long id) {
        BahanBaku bahanBaku = getBahanBakuById(id);
        bahanBakuRepository.delete(bahanBaku);
    }

    @Transactional
    public BahanBaku prosesBarangMasuk(Long id, Integer jumlah, String keterangan) {
        BahanBaku bahanBaku = getBahanBakuById(id);
        bahanBaku.tambahStok(jumlah);
        bahanBakuRepository.save(bahanBaku);
        catatRiwayat(bahanBaku, "MASUK", jumlah, keterangan);
        return bahanBaku;
    }

    @Transactional
    public BahanBaku prosesBarangKeluar(Long id, Integer jumlah, String keterangan) {
        BahanBaku bahanBaku = getBahanBakuById(id);
        bahanBaku.kurangiStok(jumlah);
        bahanBakuRepository.save(bahanBaku);
        catatRiwayat(bahanBaku, "KELUAR", jumlah, keterangan);
        return bahanBaku;
    }

    private void catatRiwayat(BahanBaku bahanBaku, String jenis, Integer jumlah, String keterangan) {
        RiwayatStok riwayat = new RiwayatStok();
        riwayat.setBahanBaku(bahanBaku);
        riwayat.setJenisTransaksi(jenis);
        riwayat.setJumlah(jumlah);
        riwayat.setKeterangan(keterangan);
        riwayat.setTanggal(LocalDateTime.now());
        riwayatStokRepository.save(riwayat);
    }
}
