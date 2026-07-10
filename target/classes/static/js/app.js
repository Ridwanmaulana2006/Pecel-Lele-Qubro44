const API_BASE = 'http://localhost:8082/api';

// Format Tanggal
const formatTanggal = (dateStr) => {
    if(!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

// Sidebar Toggle (Mobile)
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}

// Interval untuk fitur real-time
let realTimeInterval = null;

// SPA Navigation
function showPage(pageId, element = null) {
    // Gunakan class .active agar animasi fadeIn dari Tailwind / CSS berfungsi
    document.querySelectorAll('.page-view').forEach(el => {
        el.classList.remove('active');
        el.style.display = 'none'; // Tetap gunakan none untuk sembunyikan element
    });
    
    const targetPage = document.getElementById('page-' + pageId);
    if(targetPage) {
        targetPage.style.display = 'block';
        setTimeout(() => targetPage.classList.add('active'), 10);
    }
    
    if(element) {
        // Hapus class active dari semua menu navigasi
        document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
        element.classList.add('active');
    }

    // Bersihkan interval sebelumnya jika ada
    if (realTimeInterval) {
        clearInterval(realTimeInterval);
        realTimeInterval = null;
    }

    // Load Data
    if(pageId === 'dashboard') {
        loadDashboard();
        realTimeInterval = setInterval(loadDashboard, 5000);
    }
    if(pageId === 'bahan-baku') {
        loadBahanBaku();
        realTimeInterval = setInterval(loadBahanBaku, 3000);
    }
    if(pageId === 'riwayat-stok') {
        loadRiwayatStok();
        realTimeInterval = setInterval(loadRiwayatStok, 5000);
    }
    
    // Auto-close sidebar on mobile after clicking
    if(window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.remove('active');
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}

// Modals Helper
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
        if(modalId === 'modalBahan') document.getElementById('formBahan').reset();
        if(modalId === 'modalMasuk') document.getElementById('formMasuk').reset();
        if(modalId === 'modalKeluar') document.getElementById('formKeluar').reset();
    }, 300);
}

// Fetch API Helper
async function fetchAPI(url, options = {}) {
    try {
        const response = await fetch(API_BASE + url, options);
        if(!response.ok) throw new Error(await response.text());
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
}

// ========================
// LOGIKA DASHBOARD
// ========================
let myChart = null;
let cachedRiwayatChart = [];

// Helper for date formatting
const getPastDays = (days) => {
    let result = [];
    for(let i = days - 1; i >= 0; i--) {
        let d = new Date();
        d.setDate(d.getDate() - i);
        let dateStr = d.toISOString().split('T')[0];
        result.push(dateStr);
    }
    return result;
};

// Render Chart function
function renderDashboardChart(riwayatData) {
    const ctx = document.getElementById('stokChart');
    if(!ctx) return;
    
    // Get filter days
    const filterSelect = document.getElementById('chart-filter');
    const days = filterSelect ? parseInt(filterSelect.value) : 7;
    
    // Generate X-axis labels (Past N days)
    const labels = getPastDays(days);
    
    // Group transactions by date
    let inData = new Array(days).fill(0);
    let outData = new Array(days).fill(0);
    
    if(riwayatData && riwayatData.length > 0) {
        riwayatData.forEach(r => {
            if(!r.tanggal) return;
            let dateStr = r.tanggal.split('T')[0];
            let index = labels.indexOf(dateStr);
            if(index !== -1) {
                if(r.jenisTransaksi === 'MASUK') {
                    inData[index] += r.jumlah;
                } else {
                    outData[index] += r.jumlah;
                }
            }
        });
    }
    
    // Format labels for display (e.g. "Jul 02")
    const displayLabels = labels.map(dateStr => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('id-ID', { month: 'short', day: 'numeric' });
    });

    if(myChart) {
        myChart.destroy();
    }

    const context = ctx.getContext('2d');
    
    // Gradient for Masuk
    let gradientIn = context.createLinearGradient(0, 0, 0, 400);
    gradientIn.addColorStop(0, 'rgba(16, 185, 129, 0.4)');
    gradientIn.addColorStop(1, 'rgba(16, 185, 129, 0.05)');
    
    // Gradient for Keluar
    let gradientOut = context.createLinearGradient(0, 0, 0, 400);
    gradientOut.addColorStop(0, 'rgba(245, 158, 11, 0.4)');
    gradientOut.addColorStop(1, 'rgba(245, 158, 11, 0.05)');

    myChart = new Chart(context, {
        type: 'line',
        data: {
            labels: displayLabels,
            datasets: [
                {
                    label: 'Barang Masuk',
                    data: inData,
                    backgroundColor: gradientIn,
                    borderColor: '#10b981',
                    borderWidth: 3,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#10b981',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    fill: false,
                    tension: 0
                },
                {
                    label: 'Barang Keluar',
                    data: outData,
                    backgroundColor: gradientOut,
                    borderColor: '#f59e0b',
                    borderWidth: 3,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#f59e0b',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    fill: false,
                    tension: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top', labels: { font: { family: 'Inter', size: 12 }, color: '#64748b', usePointStyle: true, padding: 20 } },
                tooltip: { backgroundColor: '#0f172a', titleFont: { family: 'Inter', size: 13 }, bodyFont: { family: 'Inter', size: 13 }, padding: 12, cornerRadius: 8 }
            },
            scales: {
                x: { grid: { display: false, drawBorder: false }, ticks: { font: { family: 'Inter', size: 11 }, color: '#64748b' } },
                y: { beginAtZero: true, grid: { color: '#e2e8f0', drawBorder: false, borderDash: [4, 4] }, ticks: { font: { family: 'Inter', size: 11 }, color: '#64748b', padding: 10 } }
            },
            interaction: { mode: 'index', intersect: false },
            animation: {
                x: {
                    type: 'number',
                    easing: 'linear',
                    duration: 1500 / displayLabels.length,
                    from: NaN,
                    delay(ctx) {
                        if (ctx.type !== 'data' || ctx.xStarted) return 0;
                        ctx.xStarted = true;
                        return ctx.index * (1500 / displayLabels.length);
                    }
                },
                y: {
                    type: 'number',
                    easing: 'linear',
                    duration: 1500 / displayLabels.length,
                    from: (ctx) => {
                        return ctx.index === 0 ? ctx.chart.scales.y.getPixelForValue(0) : ctx.chart.getDatasetMeta(ctx.datasetIndex).data[ctx.index - 1].getProps(['y'], true).y;
                    },
                    delay(ctx) {
                        if (ctx.type !== 'data' || ctx.yStarted) return 0;
                        ctx.yStarted = true;
                        return ctx.index * (1500 / displayLabels.length);
                    }
                }
            }
        }
    });
}

function updateChartFilter() {
    renderDashboardChart(cachedRiwayatChart);
}

// Load Dashboard Data
async function loadDashboard() {
    checkNotifikasi(); // Cek notifikasi saat load dashboard
    
    const data = await fetchAPI('/dashboard/stats');
    if(data) {
        const elBahan = document.getElementById('stat-bahan');
        if (elBahan) elBahan.innerText = data.totalBahanBaku || 0;
        
        const elRiwayat = document.getElementById('stat-riwayat');
        if (elRiwayat) elRiwayat.innerText = data.totalRiwayat || 0;
    }
    
    // Fetch riwayat for the chart
    const riwayatData = await fetchAPI('/riwayat-stok');
    if(riwayatData) {
        cachedRiwayatChart = riwayatData;
        renderDashboardChart(riwayatData);
    }
}

// ========================
// LOGIKA BAHAN BAKU (CRUD + IN/OUT)
// ========================
let cachedBahanBaku = [];

async function loadBahanBaku() {
    const data = await fetchAPI('/bahanbaku');
    if(data) {
        cachedBahanBaku = data;
        checkNotifikasi(data); // Cek notifikasi dengan data yang sudah di-fetch
        
        const tbody = document.getElementById('table-bahan');
        tbody.innerHTML = '';
        if(data.length > 0) {
            data.forEach(b => {
                let isWarning = b.stok < 10;
                let warnIcon = isWarning ? `<i data-lucide="alert-circle" class="w-4 h-4 text-rose-500"></i>` : '';
                let stokClass = isWarning ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold';
                let stokBg = isWarning ? 'bg-rose-50' : 'bg-emerald-50';
                
                tbody.innerHTML += `
<tr class="group">
    <td class="font-medium text-slate-400">#${b.id}</td>
    <td class="font-semibold text-slate-800">${b.nama}</td>
    <td>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-lg ${stokBg}">
            <span class="${stokClass}">${b.stok}</span>
            ${warnIcon}
        </div>
    </td>
    <td class="text-slate-500 font-medium">${b.satuan}</td>
    <td>
        <div class="flex gap-2 justify-center">
            <button onclick="bukaModalMasuk(${b.id}, '${b.nama}')" class="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i> IN
            </button>
            <button onclick="bukaModalKeluar(${b.id}, '${b.nama}', ${b.stok})" class="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 transition-colors">
                <i data-lucide="minus" class="w-3.5 h-3.5"></i> OUT
            </button>
            <div class="w-px h-6 bg-slate-200 mx-1"></div>
            <button onclick="bukaModalEdit(${b.id})" class="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                <i data-lucide="edit-2" class="w-4 h-4"></i>
            </button>
            <button onclick="hapusBahan(${b.id})" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Delete">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
        </div>
    </td>
</tr>
                `;
            });
            if(window.lucide) lucide.createIcons();
        } else {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center text-slate-500 py-8">Belum ada data bahan baku.</td></tr>';
        }
    }
}

async function simpanBahanBaru(e) {
    e.preventDefault();
    const payload = {
        nama: document.getElementById('bahan_nama').value,
        stok: parseInt(document.getElementById('bahan_stok').value),
        satuan: document.getElementById('bahan_satuan').value
    };

    const response = await fetch(API_BASE + '/bahanbaku', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if(response.ok) {
        alert('Bahan baku baru berhasil ditambahkan!');
        closeModal('modalBahan');
        loadBahanBaku();
        loadDashboard();
    } else {
        alert('Gagal menambah bahan baku.');
    }
}

function bukaModalEdit(id) {
    const bahan = cachedBahanBaku.find(b => b.id === id);
    if(bahan) {
        document.getElementById('edit_bahan_id').value = bahan.id;
        document.getElementById('edit_bahan_nama').value = bahan.nama;
        document.getElementById('edit_bahan_satuan').value = bahan.satuan;
        openModal('modalEditBahan');
    }
}

async function prosesEditBahan(e) {
    e.preventDefault();
    const id = document.getElementById('edit_bahan_id').value;
    const payload = {
        nama: document.getElementById('edit_bahan_nama').value,
        satuan: document.getElementById('edit_bahan_satuan').value
    };

    const response = await fetch(API_BASE + `/bahanbaku/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if(response.ok) {
        closeModal('modalEditBahan');
        loadBahanBaku();
    } else {
        alert('Gagal mengupdate bahan baku.');
    }
}

async function hapusBahan(id) {
    if(confirm('Yakin ingin menghapus bahan baku ini? Seluruh riwayat stoknya juga akan ikut terhapus!')) {
        await fetchAPI(`/bahanbaku/${id}`, { method: 'DELETE' });
        loadBahanBaku();
        loadDashboard();
    }
}

// ========================
// LOGIKA BARANG MASUK / KELUAR
// ========================

function bukaModalMasuk(id, nama) {
    document.getElementById('masuk_bahan_id').value = id;
    document.getElementById('masuk_bahan_nama').innerText = nama;
    openModal('modalMasuk');
}

async function prosesBarangMasuk(e) {
    e.preventDefault();
    const id = document.getElementById('masuk_bahan_id').value;
    const payload = {
        jumlah: parseInt(document.getElementById('masuk_jumlah').value),
        keterangan: document.getElementById('masuk_keterangan').value
    };

    const response = await fetch(API_BASE + `/bahanbaku/${id}/masuk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if(response.ok) {
        closeModal('modalMasuk');
        loadBahanBaku();
        alert('Stok berhasil ditambahkan!');
    } else {
        alert('Gagal memproses barang masuk: ' + await response.text());
    }
}

function bukaModalKeluar(id, nama, stokSekarang) {
    document.getElementById('keluar_bahan_id').value = id;
    document.getElementById('keluar_bahan_nama').innerText = nama;
    document.getElementById('keluar_sisa_stok').innerText = stokSekarang;
    
    // Set max attribute
    const inputJumlah = document.getElementById('keluar_jumlah');
    inputJumlah.setAttribute('max', stokSekarang);
    
    openModal('modalKeluar');
}

async function prosesBarangKeluar(e) {
    e.preventDefault();
    const id = document.getElementById('keluar_bahan_id').value;
    const payload = {
        jumlah: parseInt(document.getElementById('keluar_jumlah').value),
        keterangan: document.getElementById('keluar_keterangan').value
    };

    const response = await fetch(API_BASE + `/bahanbaku/${id}/keluar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if(response.ok) {
        closeModal('modalKeluar');
        loadBahanBaku();
        alert('Stok berhasil dikurangi!');
    } else {
        alert('Gagal memproses barang keluar: ' + await response.text());
    }
}

// ========================
// LOGIKA RIWAYAT STOK (LOG)
// ========================
async function loadRiwayatStok() {
    const data = await fetchAPI('/riwayat-stok');
    const tbody = document.getElementById('table-riwayat-stok');
    tbody.innerHTML = '';
    if(data && data.length > 0) {
        data.forEach(r => {
            let jenisBadge = r.jenisTransaksi === 'MASUK' 
                ? '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>MASUK</span>'
                : '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>KELUAR</span>';
                
            let jumlahStyle = r.jenisTransaksi === 'MASUK' ? 'text-emerald-600' : 'text-amber-600';
            let tanda = r.jenisTransaksi === 'MASUK' ? '+' : '-';

            tbody.innerHTML += `
<tr class="group">
    <td>
        <div class="flex items-center gap-2">
            <i data-lucide="calendar" class="w-4 h-4 text-slate-400"></i>
            <span class="text-slate-500 font-medium text-sm">${formatTanggal(r.tanggal)}</span>
        </div>
    </td>
    <td>${jenisBadge}</td>
    <td class="font-semibold text-slate-800">${r.bahanBaku.nama}</td>
    <td class="font-bold ${jumlahStyle}">${tanda}${r.jumlah} <span class="text-xs font-medium opacity-70">${r.bahanBaku.satuan}</span></td>
    <td class="text-slate-500 text-sm">${r.keterangan || '-'}</td>
</tr>
            `;
        });
        if(window.lucide) lucide.createIcons();
    } else {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-slate-500 py-8">Belum ada riwayat pergerakan stok.</td></tr>';
    }
}

// ========================
// LOGIKA NOTIFIKASI
// ========================
function toggleNotifikasi() {
    const panel = document.getElementById('notif-panel');
    if(panel.classList.contains('hidden')) {
        panel.classList.remove('hidden');
        setTimeout(() => panel.classList.remove('opacity-0'), 10);
    } else {
        panel.classList.add('opacity-0');
        setTimeout(() => panel.classList.add('hidden'), 300);
    }
}

async function checkNotifikasi(prefetchedData = null) {
    const data = prefetchedData || await fetchAPI('/bahanbaku');
    if(!data) return;
    
    const lowStockItems = data.filter(b => b.stok < 10);
    const dot = document.getElementById('notif-dot');
    const count = document.getElementById('notif-count');
    const list = document.getElementById('notif-list');
    
    if(!dot || !count || !list) return;
    
    if(lowStockItems.length > 0) {
        dot.classList.remove('hidden');
        count.innerText = lowStockItems.length;
        
        let html = '';
        lowStockItems.forEach(b => {
            html += `
                <div class="p-3 hover:bg-slate-50 border-b border-slate-50 last:border-0 rounded-lg transition-colors cursor-pointer" onclick="showPage('bahan-baku', document.querySelector('.nav-link[onclick*=\\'bahan-baku\\']'))">
                    <div class="flex items-start gap-3">
                        <div class="mt-0.5 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0">
                            <i data-lucide="alert-triangle" class="w-4 h-4"></i>
                        </div>
                        <div>
                            <p class="text-sm font-semibold text-slate-800">${b.nama}</p>
                            <p class="text-xs text-slate-500 mt-0.5">Sisa stok menipis: <span class="font-bold text-red-600">${b.stok} ${b.satuan}</span></p>
                        </div>
                    </div>
                </div>
            `;
        });
        list.innerHTML = html;
        if(window.lucide) lucide.createIcons();
    } else {
        dot.classList.add('hidden');
        count.innerText = '0';
        list.innerHTML = '<div class="p-6 text-center text-slate-500 text-sm"><i data-lucide="check-circle" class="w-8 h-8 text-emerald-400 mx-auto mb-2"></i>Semua stok dalam keadaan aman.</div>';
        if(window.lucide) lucide.createIcons();
    }
}

// ========================
// LOGIKA PENCARIAN GLOBAL
// ========================
function fiturPencarian() {
    const input = document.getElementById('global_search');
    if(!input) return;
    const filter = input.value.toLowerCase();
    
    // Auto navigasi ke Stok Bahan Baku jika sedang di Dashboard dan mulai mengetik
    const dashboardPage = document.getElementById('page-dashboard');
    if (filter.length > 0 && dashboardPage && dashboardPage.classList.contains('active')) {
        // Cari tombol navigasi bahan baku dan klik
        const navBahanBaku = document.querySelector('.nav-link[onclick="showPage(\'bahan-baku\', this)"]');
        if (navBahanBaku) showPage('bahan-baku', navBahanBaku);
    }

    // Filter Tabel Bahan Baku
    const trBahan = document.querySelectorAll('#table-bahan tr.group');
    trBahan.forEach(tr => {
        const text = tr.innerText.toLowerCase();
        tr.style.display = text.includes(filter) ? '' : 'none';
    });

    // Filter Tabel Riwayat Stok
    const trRiwayat = document.querySelectorAll('#table-riwayat-stok tr.group');
    trRiwayat.forEach(tr => {
        const text = tr.innerText.toLowerCase();
        tr.style.display = text.includes(filter) ? '' : 'none';
    });
}

// ========================
// LOGIKA PROFIL ADMIN
// ========================
function loadProfilDisplay() {
    const nama = localStorage.getItem('admin_nama_tampilan') || 'Admin Gudang';
    const toko = localStorage.getItem('admin_nama_toko') || 'Pecel Lele Qubro';
    
    const elNama = document.getElementById('profil_nama_display');
    const elToko = document.getElementById('profil_toko_display');
    const elInisial = document.getElementById('profil_inisial_display');
    
    if(elNama) elNama.innerText = nama;
    if(elToko) elToko.innerText = toko;
    if(elInisial) elInisial.innerText = nama.charAt(0).toUpperCase();
}

function bukaModalProfil() {
    document.getElementById('profil_nama').value = localStorage.getItem('admin_nama_tampilan') || 'Admin Gudang';
    document.getElementById('profil_toko').value = localStorage.getItem('admin_nama_toko') || 'Pecel Lele Qubro';
    document.getElementById('profil_user').value = localStorage.getItem('admin_username') || 'admin';
    document.getElementById('profil_pass').value = ''; // Kosongkan password saat diedit
    openModal('modalProfil');
}

function simpanProfil(e) {
    e.preventDefault();
    const newNama = document.getElementById('profil_nama').value;
    const newToko = document.getElementById('profil_toko').value;
    const newUser = document.getElementById('profil_user').value;
    const newPass = document.getElementById('profil_pass').value;
    
    localStorage.setItem('admin_nama_tampilan', newNama);
    localStorage.setItem('admin_nama_toko', newToko);
    localStorage.setItem('admin_username', newUser);
    
    if(newPass.trim() !== '') {
        localStorage.setItem('admin_password', newPass);
    }
    
    loadProfilDisplay();
    closeModal('modalProfil');
    
    // Tampilkan notifikasi sukses kecil
    alert('Profil dan Akun berhasil diperbarui!');
}

// ========================
// LOGIKA EXPORT LAPORAN
// ========================
async function unduhLaporan() {
    const btn = document.querySelector('button[onclick="unduhLaporan()"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Memproses...';
    if(window.lucide) lucide.createIcons();
    
    try {
        const data = await fetchAPI('/bahanbaku');
        if(!data || data.length === 0) {
            alert('Tidak ada data stok untuk diunduh.');
            btn.innerHTML = originalText;
            if(window.lucide) lucide.createIcons();
            return;
        }

        // Buat format Excel (menggunakan pendekatan HTML Table agar rapi dan bisa diberi warna/styling)
        let excelContent = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="utf-8">
            <style>
                th { background-color: #0f172a; color: white; font-weight: bold; padding: 10px; border: 1px solid #e2e8f0; text-align: left; }
                td { padding: 8px; border: 1px solid #e2e8f0; }
                .stok-rendah { background-color: #fee2e2; color: #991b1b; font-weight: bold; }
                h2 { font-family: sans-serif; color: #0f172a; }
            </style>
        </head>
        <body>
            <h2>Laporan Stok - Pecel Lele Qubro 44</h2>
            <p>Dicetak pada: ${new Date().toLocaleString('id-ID')}</p>
            <table>
                <tr>
                    <th>ID Barang</th>
                    <th>Nama Bahan Baku</th>
                    <th>Sisa Stok Saat Ini</th>
                    <th>Satuan</th>
                </tr>
        `;
        
        data.forEach(b => {
            const isLow = b.stok < 10 ? 'class="stok-rendah"' : '';
            excelContent += `
                <tr>
                    <td>${b.id}</td>
                    <td>${b.nama}</td>
                    <td ${isLow}>${b.stok}</td>
                    <td>${b.satuan}</td>
                </tr>
            `;
        });
        
        excelContent += `</table></body></html>`;

        // Buat objek Blob sebagai Excel file
        const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel' });
        const url = URL.createObjectURL(blob);
        
        // Buat elemen link tersembunyi untuk memicu unduhan
        const link = document.createElement("a");
        const dateStr = new Date().toISOString().split('T')[0];
        link.setAttribute("href", url);
        link.setAttribute("download", `Laporan_Stok_Qubro_${dateStr}.xls`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
    } catch(err) {
        alert('Gagal mengunduh laporan.');
    }
    
    // Kembalikan teks tombol
    setTimeout(() => {
        btn.innerHTML = originalText;
        if(window.lucide) lucide.createIcons();
    }, 500);
}

// Init Application First Load
window.onload = () => {
    loadProfilDisplay();
    loadDashboard();
};
