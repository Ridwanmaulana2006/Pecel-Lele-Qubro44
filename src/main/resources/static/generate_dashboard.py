import re

base_dir = r"c:\Users\ridwan maulana\Documents\RIDWAN\PBO\PBOdanADPL_Kelompok_4\pecel-lele-qubro\stitch_qubro_44_inventory_system (1)\stitch_qubro_44_inventory_system"

def read_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

dash_code = read_file(base_dir + r"\dashboard_overview\code.html")
stok_code = read_file(base_dir + r"\stok_bahan_baku_professional_v3\code.html")
riwayat_code = read_file(base_dir + r"\riwayat_pergerakan_professional_v3\code.html")

# Extract head and config from dash_code
head_match = re.search(r'<head>.*?</head>', dash_code, re.DOTALL)
head = head_match.group(0) if head_match else ""
# Add Chart.js and custom JS/CSS to head
head = head.replace('</head>', '''
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script>
        if(localStorage.getItem('isLoggedIn') !== 'true') {
            window.location.href = 'index.html';
        }
    </script>
    <style>
        .page-view { display: none; }
        .page-view.active { display: block; }
        
        /* Modal Styles */
        .modal-overlay {
            display: none;
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(15, 23, 42, 0.4);
            backdrop-filter: blur(4px);
            z-index: 100;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .modal-overlay.show { display: flex; opacity: 1; }
        .modal-content {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255,255,255,0.4);
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            border-radius: 1rem;
            width: 100%;
            max-width: 500px;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        }
        .modal-overlay.show .modal-content { transform: translateY(0); }
    </style>
</head>''')

# Sidebar & Topbar from dash_code
sidebar_match = re.search(r'<!-- SideNavBar -->.*?</aside>', dash_code, re.DOTALL)
sidebar = sidebar_match.group(0) if sidebar_match else ""

topbar_match = re.search(r'<!-- TopNavBar -->.*?</header>', dash_code, re.DOTALL)
topbar = topbar_match.group(0) if topbar_match else ""

# Modify sidebar links to use onclick showPage
sidebar = sidebar.replace('href="#"', 'href="#" onclick="showPage(\'dashboard\', this)"')

# Main content blocks
dash_content_match = re.search(r'(<!-- Dashboard Header -->.*?)</div>\s*</main>', dash_code, re.DOTALL)
dash_content = dash_content_match.group(1) if dash_content_match else ""

stok_content_match = re.search(r'(<!-- Page Header -->.*?)</div>\s*</main>', stok_code, re.DOTALL)
stok_content = stok_content_match.group(1) if stok_content_match else ""

riwayat_content_match = re.search(r'(<!-- Page Header -->.*?)</div>\s*</main>', riwayat_code, re.DOTALL)
riwayat_content = riwayat_content_match.group(1) if riwayat_content_match else ""

# Add canvas in dashboard content if it's missing (it should be there based on user prompt, but just in case)
if '<canvas' not in dash_content:
    dash_content = dash_content + """
    <!-- Area Grafik -->
    <div class="mt-8 glass-card rounded-xl p-6 ambient-shadow">
        <div class="flex items-center justify-between mb-6">
            <h3 class="font-headline-md text-lg font-semibold text-on-surface">Grafik Sisa Stok Saat Ini</h3>
        </div>
        <div class="w-full h-64">
            <canvas id="stokChart"></canvas>
        </div>
    </div>
    """

# Add empty tbody for our app.js to populate
stok_content = re.sub(r'<tbody>.*?</tbody>', '<tbody id="table-bahan"></tbody>', stok_content, flags=re.DOTALL)
riwayat_content = re.sub(r'<tbody>.*?</tbody>', '<tbody id="table-riwayat-stok"></tbody>', riwayat_content, flags=re.DOTALL)

# Assemble
html = f"""<!DOCTYPE html>
<html lang="id">
{head}
<body class="bg-background text-on-background font-body-md antialiased overflow-hidden flex h-screen w-screen">
{sidebar}
<main class="flex-1 flex flex-col h-full relative overflow-hidden transition-all duration-300 md:ml-[280px]">
{topbar}
<div class="p-8 pb-24 h-[calc(100vh-80px)] overflow-y-auto mt-20">

    <div id="page-dashboard" class="page-view active">
        {dash_content}
    </div>

    <div id="page-bahan-baku" class="page-view">
        {stok_content}
    </div>

    <div id="page-riwayat-stok" class="page-view">
        {riwayat_content}
    </div>

</div>
</main>

<!-- Modals will be built here -->
<div id="modalBahan" class="modal-overlay">
    <div class="modal-content p-6">
        <div class="flex justify-between items-center mb-6">
            <h3 class="font-headline-md text-xl font-semibold text-primary">Tambah Jenis Bahan Baku</h3>
            <button onclick="closeModal('modalBahan')" class="text-secondary hover:text-error"><span class="material-symbols-outlined">close</span></button>
        </div>
        <form id="formBahan" onsubmit="simpanBahanBaru(event)" class="flex flex-col gap-4">
            <div>
                <label class="block text-sm font-semibold mb-1">Nama Bahan</label>
                <input type="text" id="bahan_nama" required class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-primary focus:border-primary">
            </div>
            <div>
                <label class="block text-sm font-semibold mb-1">Stok Awal</label>
                <input type="number" id="bahan_stok" required min="0" class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-primary focus:border-primary">
            </div>
            <div>
                <label class="block text-sm font-semibold mb-1">Satuan</label>
                <select id="bahan_satuan" required class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-primary focus:border-primary">
                    <option value="Ekor">Ekor</option>
                    <option value="Potong">Potong</option>
                    <option value="Gram">Gram</option>
                    <option value="Kg">Kg</option>
                    <option value="Pcs">Pcs</option>
                    <option value="Porsi">Porsi</option>
                    <option value="Liter">Liter</option>
                </select>
            </div>
            <div class="flex justify-end gap-3 mt-4">
                <button type="button" onclick="closeModal('modalBahan')" class="px-4 py-2 rounded-lg border border-outline-variant text-secondary hover:bg-surface-variant transition">Batal</button>
                <button type="submit" class="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container transition font-semibold">Simpan Data</button>
            </div>
        </form>
    </div>
</div>

<div id="modalMasuk" class="modal-overlay">
    <div class="modal-content p-6">
        <div class="flex justify-between items-center mb-4">
            <h3 class="font-headline-md text-xl font-semibold text-[#10b981]">Barang Masuk (Restock)</h3>
            <button onclick="closeModal('modalMasuk')" class="text-secondary hover:text-error"><span class="material-symbols-outlined">close</span></button>
        </div>
        <form id="formMasuk" onsubmit="prosesBarangMasuk(event)" class="flex flex-col gap-4">
            <input type="hidden" id="masuk_bahan_id">
            <p class="text-sm">Bahan: <strong id="masuk_bahan_nama" class="text-lg"></strong></p>
            <div>
                <label class="block text-sm font-semibold mb-1">Jumlah Masuk</label>
                <input type="number" id="masuk_jumlah" required min="1" class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-[#10b981] focus:border-[#10b981]">
            </div>
            <div>
                <label class="block text-sm font-semibold mb-1">Keterangan</label>
                <input type="text" id="masuk_keterangan" class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-[#10b981] focus:border-[#10b981]">
            </div>
            <div class="flex justify-end gap-3 mt-4">
                <button type="button" onclick="closeModal('modalMasuk')" class="px-4 py-2 rounded-lg border border-outline-variant text-secondary">Batal</button>
                <button type="submit" class="px-4 py-2 rounded-lg bg-[#10b981] text-white hover:bg-emerald-600 font-semibold">Tambah Stok</button>
            </div>
        </form>
    </div>
</div>

<div id="modalKeluar" class="modal-overlay">
    <div class="modal-content p-6">
        <div class="flex justify-between items-center mb-4">
            <h3 class="font-headline-md text-xl font-semibold text-[#f59e0b]">Barang Keluar (Pemakaian)</h3>
            <button onclick="closeModal('modalKeluar')" class="text-secondary hover:text-error"><span class="material-symbols-outlined">close</span></button>
        </div>
        <form id="formKeluar" onsubmit="prosesBarangKeluar(event)" class="flex flex-col gap-4">
            <input type="hidden" id="keluar_bahan_id">
            <p class="text-sm">Bahan: <strong id="keluar_bahan_nama" class="text-lg"></strong> (Sisa: <span id="keluar_sisa_stok" class="font-bold text-[#f59e0b]"></span>)</p>
            <div>
                <label class="block text-sm font-semibold mb-1">Jumlah Keluar</label>
                <input type="number" id="keluar_jumlah" required min="1" class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-[#f59e0b] focus:border-[#f59e0b]">
            </div>
            <div>
                <label class="block text-sm font-semibold mb-1">Keterangan</label>
                <input type="text" id="keluar_keterangan" required class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-[#f59e0b] focus:border-[#f59e0b]">
            </div>
            <div class="flex justify-end gap-3 mt-4">
                <button type="button" onclick="closeModal('modalKeluar')" class="px-4 py-2 rounded-lg border border-outline-variant text-secondary">Batal</button>
                <button type="submit" class="px-4 py-2 rounded-lg bg-[#f59e0b] text-white hover:bg-amber-600 font-semibold">Kurangi Stok</button>
            </div>
        </form>
    </div>
</div>

<div id="modalEditBahan" class="modal-overlay">
    <div class="modal-content p-6">
        <div class="flex justify-between items-center mb-4">
            <h3 class="font-headline-md text-xl font-semibold text-primary">Edit Bahan Baku</h3>
            <button onclick="closeModal('modalEditBahan')" class="text-secondary hover:text-error"><span class="material-symbols-outlined">close</span></button>
        </div>
        <form id="formEditBahan" onsubmit="prosesEditBahan(event)" class="flex flex-col gap-4">
            <input type="hidden" id="edit_bahan_id">
            <div>
                <label class="block text-sm font-semibold mb-1">Nama Bahan</label>
                <input type="text" id="edit_bahan_nama" required class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-primary focus:border-primary">
            </div>
            <div>
                <label class="block text-sm font-semibold mb-1">Satuan</label>
                <input type="text" id="edit_bahan_satuan" required class="w-full rounded-lg border-outline-variant bg-surface px-4 py-2 focus:ring-primary focus:border-primary">
            </div>
            <p class="text-xs text-secondary">*Stok hanya bisa diubah melalui form Barang Masuk/Keluar.</p>
            <div class="flex justify-end gap-3 mt-4">
                <button type="button" onclick="closeModal('modalEditBahan')" class="px-4 py-2 rounded-lg border border-outline-variant text-secondary">Batal</button>
                <button type="submit" class="px-4 py-2 rounded-lg bg-primary text-white font-semibold">Update Data</button>
            </div>
        </form>
    </div>
</div>

<script src="js/app.js"></script>
</body>
</html>
"""

with open(r"c:\Users\ridwan maulana\Documents\RIDWAN\PBO\PBOdanADPL_Kelompok_4\pecel-lele-qubro\src\main\resources\static\dashboard.html", "w", encoding="utf-8") as f:
    f.write(html)
print("Done")
