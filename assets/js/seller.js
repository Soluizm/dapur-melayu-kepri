(() => {
    'use strict';

    // Kunci localStorage bersama dengan halaman pembeli (app.js)
    const STORAGE_KEYS = {
        config: 'dmk_store_config_v1',
        menu: 'dmk_menu_items_v1',
        bundles: 'dmk_bundles_v1',
        orders: 'dmk_orders_v1',
    };
    const SESSION_UNLOCK_KEY = 'dmk_seller_unlocked_v1';

    const CATEGORY_LABELS = {
        berat: 'Makanan Berat',
        camilan: 'Camilan',
        oleholeh: 'Oleh-Oleh',
        minuman: 'Minuman Khas',
        paket: 'Paket Hemat',
    };

    const STATUS_LIST = ['Baru', 'Diproses', 'Siap Kirim', 'Selesai', 'Batal'];

    const DEFAULT_STORE_CONFIG = {
        brandName: 'Dapur Melayu Kepri',
        whatsappNumber: '628XXXXXXXXXX',
        defaultWaText: 'Halo Dapur Melayu Kepri, saya mau tanya menu dan stok hari ini.',
        openHours: 'Setiap Hari, 08.00 – 21.00 WIB',
        isOpen: true,
        sellerPin: '123456',
    };

    const DEFAULT_MENU_ITEMS = [
        {
            id: 'mie-tarempa',
            name: 'Mie Tarempa (Basah / Goreng)',
            category: 'berat',
            categoryLabel: 'Makanan Berat',
            origin: 'Khas Anambas',
            price: 22000,
            unit: 'per porsi',
            badge: 'Best Seller',
            image: 'assets/images/mie-tarempa.jpg',
            desc: 'Mi kuning tebal kenyal dimasak dengan bumbu rempah gurih-pedas, suwiran ikan tongkol melimpah, tauge, dan telur.',
            ingredients: 'Mi kuning tebal, ikan tongkol suwir, telur, tauge, rempah Tarempa',
            spice: 'Gurih Pedas (bisa request tidak pedas)',
            serving: 'Disajikan hangat (pilih basah / goreng)',
            inStock: true,
        },
        {
            id: 'gonggong-rebus',
            name: 'Gonggong Rebus Sambal Khas',
            category: 'berat',
            categoryLabel: 'Makanan Berat',
            origin: 'Khas Bintan & Batam',
            price: 42000,
            unit: 'per porsi',
            badge: 'Ikonik Kepri',
            image: 'assets/images/gonggong-rebus.jpg',
            desc: 'Siput laut endemik Kepulauan Riau direbus dengan serai & rempah, disajikan bersama sambal asam manis dan sambal terasi.',
            ingredients: '15–18 ekor gonggong segar, serai, jeruk nipis, 2 macam sambal',
            spice: 'Gurih Segar + Sambal Asam Pedas',
            serving: 'Direbus segar saat dipesan (area lokal)',
            inStock: true,
        },
        {
            id: 'lakse-kuah-ikan',
            name: 'Lakse Kuah Kari Ikan',
            category: 'berat',
            categoryLabel: 'Makanan Berat',
            origin: 'Khas Melayu Kepri',
            price: 18000,
            unit: 'per porsi',
            badge: '',
            image: 'assets/images/lakse-kuah-ikan.jpg',
            desc: 'Mi sagu lembut khas Melayu disiram kuah kari ikan tongkol yang gurih, harum rempah, dan tidak bikin enek.',
            ingredients: 'Mi sagu lembut, kuah kari ikan tongkol, bawang goreng, sambal',
            spice: 'Gurih Rempah Ringan',
            serving: 'Kuah dipisah agar tetap nikmat saat sampai',
            inStock: true,
        },
        {
            id: 'roti-jala-kari',
            name: 'Roti Jala Kuah Kari Ayam',
            category: 'berat',
            categoryLabel: 'Makanan Berat',
            origin: 'Khas Melayu',
            price: 20000,
            unit: 'per porsi',
            badge: '',
            image: 'assets/images/roti-jala-kari.jpg',
            desc: 'Roti jala lembut berpola jaring disajikan hangat bersama kuah kari ayam kental berbumbu rempah tradisional.',
            ingredients: '5 lembar roti jala, kari ayam + kentang, daun kari',
            spice: 'Gurih Kari Tradisional',
            serving: 'Cocok untuk sarapan, makan siang, & arisan',
            inStock: true,
        },
        {
            id: 'otak-otak-kepri',
            name: 'Otak-Otak Ikan & Sotong (Isi 10)',
            category: 'camilan',
            categoryLabel: 'Camilan',
            origin: 'Khas Tanjungpinang',
            price: 25000,
            unit: 'isi 10 pcs',
            badge: 'Best Seller',
            image: 'assets/images/otak-otak-kepri.jpg',
            desc: 'Otak-otak bakar daun pisang khas Tanjungpinang berbahan ikan tenggiri & sotong dengan bumbu kelapa rempah pedas.',
            ingredients: 'Ikan tenggiri, sotong, kelapa parut, cabai merah, daun pisang',
            spice: 'Gurih Pedas Harum Bakaran',
            serving: 'Dibakar segar setiap hari (bisa mix ikan & sotong)',
            inStock: true,
        },
        {
            id: 'luti-gendang',
            name: 'Luti Gendang Isi Tuna (Box 10)',
            category: 'camilan',
            categoryLabel: 'Camilan',
            origin: 'Khas Batam',
            price: 45000,
            unit: 'box isi 10 pcs',
            badge: 'Favorit',
            image: 'assets/images/luti-gendang.jpg',
            desc: 'Roti goreng renyah di luar dan empuk di dalam dengan isian abon ikan tuna gurih-pedas yang harum.',
            ingredients: 'Adonan roti lembut, abon ikan tuna rempah Melayu',
            spice: 'Gurih Sedikit Pedas',
            serving: 'Tersedia siap santap & versi frozen kirim luar kota',
            inStock: true,
        },
        {
            id: 'epok-epok',
            name: 'Epok-Epok Kari Kentang & Telur',
            category: 'camilan',
            categoryLabel: 'Camilan',
            origin: 'Khas Melayu Kepri',
            price: 21000,
            unit: 'isi 6 pcs',
            badge: '',
            image: 'assets/images/epok-epok.jpg',
            desc: 'Pastel kulit renyah khas Melayu dengan isian kentang bumbu kari harum dan potongan telur rebus.',
            ingredients: 'Kulit pastry renyah, kentang kari, potongan telur rebus',
            spice: 'Gurih Kari Lembut',
            serving: 'Nikmat disantap hangat dengan cabai rawit',
            inStock: true,
        },
        {
            id: 'bilis-gulung',
            name: 'Bilis Gulung Renyah (150g)',
            category: 'oleholeh',
            categoryLabel: 'Oleh-Oleh',
            origin: 'Khas Batam & Bintan',
            price: 45000,
            unit: 'kemasan 150g',
            badge: 'Oleh-Oleh',
            image: 'assets/images/bilis-gulung.jpg',
            desc: 'Ikan teri bilis pilihan digulung kulit adonan tipis super renyah. Kemasan rapat, awet untuk dikirim ke luar kota.',
            ingredients: 'Ikan teri bilis pilihan, kulit pangsit tipis, bumbu gurih',
            spice: 'Gurih Renyah (Original)',
            serving: 'Tahan hingga 3 bulan di kemasan kedap udara',
            inStock: true,
        },
        {
            id: 'kerupuk-atom',
            name: 'Kerupuk Atom Ikan Tenggiri (150g)',
            category: 'oleholeh',
            categoryLabel: 'Oleh-Oleh',
            origin: 'Khas Tanjungpinang & Natuna',
            price: 28000,
            unit: 'kemasan 150g',
            badge: 'Oleh-Oleh',
            image: 'assets/images/kerupuk-atom.jpg',
            desc: 'Kerupuk bulat renyah dengan rasa ikan tenggiri asli yang gurih, pas untuk camilan maupun teman makan.',
            ingredients: 'Ikan tenggiri segar, tepung tapioka, bawang putih, rempah',
            spice: 'Gurih Renyah Tidak Pedas',
            serving: 'Tahan hingga 3 bulan, aman dikirim ke seluruh Indonesia',
            inStock: true,
        },
        {
            id: 'es-laksamana',
            name: 'Es Laksamana Mengamuk',
            category: 'minuman',
            categoryLabel: 'Minuman Khas',
            origin: 'Khas Melayu Riau & Kepri',
            price: 14000,
            unit: 'per cup',
            badge: 'Segar',
            image: 'assets/images/es-laksamana.jpg',
            desc: 'Potongan mangga kweni harum berpadu kuah santan gurih, gula aren/sirup, dan es batu menyegarkan.',
            ingredients: 'Mangga kweni matang, santan gurih, sirup gula, biji selasih',
            spice: 'Manis Segar & Harum Kweni',
            serving: 'Disajikan dingin dengan es batu terpisah jika diantar',
            inStock: true,
        },
        {
            id: 'teh-obeng',
            name: 'Teh Obeng Khas Kepri',
            category: 'minuman',
            categoryLabel: 'Minuman Khas',
            origin: 'Khas Kedai Batam & TPI',
            price: 8000,
            unit: 'per cup',
            badge: '',
            image: 'assets/images/teh-obeng.jpg',
            desc: 'Es teh manis kental segar racikan khas kedai kopi Batam & Tanjungpinang, pas menemani menu pedas.',
            ingredients: 'Teh tubruk pilihan khas kedai Kepri, gula asli, es batu',
            spice: 'Manis Segar (bisa request kurang manis)',
            serving: 'Cup 16oz dingin menyegarkan',
            inStock: true,
        },
    ];

    const DEFAULT_BUNDLES = [
        {
            id: 'paket-cicip',
            name: 'Paket Cicip Melayu',
            category: 'paket',
            categoryLabel: 'Paket Hemat',
            price: 39000,
            normalPrice: 42500,
            badge: 'Untuk 1 Orang',
            featured: false,
            image: 'assets/images/mie-tarempa.jpg',
            desc: 'Pas untuk makan siang praktis dan langsung coba menu andalan Kepri.',
            items: [
                '1x Mie Tarempa (Basah / Goreng)',
                '5 pcs Otak-Otak Ikan & Sotong',
                '1x Teh Obeng Khas Kepri',
            ],
            inStock: true,
        },
        {
            id: 'paket-oleholeh',
            name: 'Paket Oleh-Oleh Kepri',
            category: 'paket',
            categoryLabel: 'Paket Hemat',
            price: 99000,
            normalPrice: 118000,
            badge: 'Best Seller',
            featured: true,
            image: 'assets/images/paket-oleholeh-hero.jpg',
            desc: 'Buah tangan lengkap khas Batam & Tanjungpinang dengan kemasan rapi tahan kirim.',
            items: [
                '1 Box Luti Gendang Isi Tuna (10 pcs)',
                '1x Bilis Gulung Renyah (150g)',
                '1x Kerupuk Atom Ikan Tenggiri (150g)',
            ],
            inStock: true,
        },
        {
            id: 'paket-keluarga',
            name: 'Paket Makan Keluarga',
            category: 'paket',
            categoryLabel: 'Paket Hemat',
            price: 125000,
            normalPrice: 155000,
            badge: 'Untuk 3–4 Orang',
            featured: false,
            image: 'assets/images/gonggong-rebus.jpg',
            desc: 'Lengkap untuk santap bersama keluarga di rumah atau kumpul akhir pekan.',
            items: [
                '2x Mie Tarempa + 1x Gonggong Rebus',
                '10 pcs Otak-Otak Ikan & Sotong',
                '2x Es Laksamana Mengamuk + 2x Teh Obeng',
            ],
            inStock: true,
        },
    ];

    // Helper Storage & Format
    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return parsed ?? fallback;
        } catch {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            showToast('Gagal menyimpan ke penyimpanan browser.');
        }
    }

    const formatRupiah = (n) => 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');

    const escapeHtml = (str) =>
        String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

    function formatDateTime(iso) {
        try {
            const d = new Date(iso);
            return d.toLocaleString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return iso || '-';
        }
    }

    function isSameLocalDay(iso) {
        try {
            const d = new Date(iso);
            const now = new Date();
            return (
                d.getFullYear() === now.getFullYear() &&
                d.getMonth() === now.getMonth() &&
                d.getDate() === now.getDate()
            );
        } catch {
            return false;
        }
    }

    function normalizeWa(raw) {
        const digits = String(raw || '').replace(/[^0-9]/g, '');
        if (!digits) return '';
        if (digits.startsWith('0')) return '62' + digits.slice(1);
        return digits;
    }

    // State Data
    let storeConfig = {};
    let menuItems = [];
    let bundles = [];
    let orders = [];

    let activeTab = 'ringkasan';
    let activeOrderFilter = 'Semua';
    let orderSearchQuery = '';
    let activeMenuCat = 'semua';

    let categoryChartInstance = null;
    let statusChartInstance = null;

    function loadAllData() {
        storeConfig = { ...DEFAULT_STORE_CONFIG, ...readJSON(STORAGE_KEYS.config, {}) };

        const savedMenu = readJSON(STORAGE_KEYS.menu, null);
        menuItems = Array.isArray(savedMenu) && savedMenu.length > 0
            ? savedMenu
            : DEFAULT_MENU_ITEMS.map((m) => ({ ...m }));

        const savedBundles = readJSON(STORAGE_KEYS.bundles, null);
        bundles = Array.isArray(savedBundles) && savedBundles.length > 0
            ? savedBundles
            : DEFAULT_BUNDLES.map((b) => ({ ...b }));

        const savedOrders = readJSON(STORAGE_KEYS.orders, []);
        orders = Array.isArray(savedOrders) ? savedOrders : [];
    }

    // Toast
    const toastEl = document.getElementById('sellerToast');
    let toastTimer = null;
    function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
    }

    // 1. GERBANG PIN
    const pinGate = document.getElementById('pinGate');
    const dashboardApp = document.getElementById('dashboardApp');
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.getElementById('pinInput');
    const pinError = document.getElementById('pinError');
    const lockBtn = document.getElementById('lockBtn');

    function unlockDashboard() {
        sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
        if (pinGate) pinGate.classList.add('hidden');
        if (dashboardApp) dashboardApp.classList.remove('hidden');
        renderAll();
    }

    function lockDashboard() {
        sessionStorage.removeItem(SESSION_UNLOCK_KEY);
        if (dashboardApp) dashboardApp.classList.add('hidden');
        if (pinGate) pinGate.classList.remove('hidden');
        if (pinInput) {
            pinInput.value = '';
            pinInput.focus();
        }
    }

    if (pinForm) {
        pinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const entered = (pinInput?.value || '').trim();
            const expected = String(storeConfig.sellerPin || DEFAULT_STORE_CONFIG.sellerPin);
            if (entered === expected) {
                if (pinError) pinError.classList.add('hidden');
                unlockDashboard();
            } else {
                if (pinError) {
                    pinError.textContent = 'PIN salah. Coba lagi (PIN default: 123456).';
                    pinError.classList.remove('hidden');
                }
                pinInput?.select();
            }
        });
    }

    if (lockBtn) lockBtn.addEventListener('click', lockDashboard);

    // 2. NAVIGASI TAB
    const sellerTabs = document.getElementById('sellerTabs');
    function switchTab(tabName) {
        activeTab = tabName;
        document.querySelectorAll('.tab-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
        });
        document.querySelectorAll('.tab-panel').forEach((panel) => {
            panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
        });
        if (tabName === 'ringkasan') {
            renderCharts();
        }
    }

    if (sellerTabs) {
        sellerTabs.addEventListener('click', (e) => {
            const btn = e.target.closest('.tab-btn');
            if (!btn) return;
            switchTab(btn.getAttribute('data-tab'));
        });
    }

    const goToOrdersBtn = document.getElementById('goToOrdersBtn');
    if (goToOrdersBtn) goToOrdersBtn.addEventListener('click', () => switchTab('pesanan'));

    // 3. RENDER HEADER & KPI
    function renderHeader() {
        const brandEl = document.getElementById('headerBrandName');
        const badgeEl = document.getElementById('headerStoreBadge');
        if (brandEl) brandEl.textContent = storeConfig.brandName || DEFAULT_STORE_CONFIG.brandName;
        if (badgeEl) {
            const isOpen = storeConfig.isOpen !== false;
            badgeEl.textContent = isOpen ? 'Buka' : 'Tutup';
            badgeEl.className = isOpen
                ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-200 border border-red-400/30';
        }
    }

    function renderKPIs() {
        const activeOrders = orders.filter((o) => o.status !== 'Batal');
        const todayOrders = activeOrders.filter((o) => isSameLocalDay(o.createdAt));
        const totalRevenue = activeOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
        const pendingOrders = orders.filter((o) => o.status === 'Baru' || o.status === 'Diproses');

        const allProducts = [...menuItems, ...bundles];
        const outOfStockCount = allProducts.filter((p) => p.inStock === false).length;

        const setText = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };

        setText('kpiTodayOrders', String(todayOrders.length));
        setText('kpiAllOrdersSub', `Total semua: ${orders.length}`);
        setText('kpiTotalRevenue', formatRupiah(totalRevenue));
        setText('kpiPendingOrders', String(pendingOrders.length));
        setText('kpiOutOfStock', String(outOfStockCount));
        setText('kpiTotalMenuSub', `Dari ${allProducts.length} produk`);
        setText('pendingOrderBadge', String(pendingOrders.length));
    }

    // 4. CHART.JS GRAFIK
    function renderCharts() {
        if (typeof Chart === 'undefined') return;

        // Data Penjualan per Kategori
        const catCounts = { berat: 0, camilan: 0, oleholeh: 0, minuman: 0, paket: 0 };
        const productCatMap = new Map();
        menuItems.forEach((m) => productCatMap.set(m.id, m.category || 'berat'));
        bundles.forEach((b) => productCatMap.set(b.id, 'paket'));

        orders
            .filter((o) => o.status !== 'Batal')
            .forEach((order) => {
                (order.items || []).forEach((item) => {
                    const cat = item.category || productCatMap.get(item.id) || 'berat';
                    if (catCounts[cat] !== undefined) {
                        catCounts[cat] += Number(item.qty) || 1;
                    }
                });
            });

        const catCanvas = document.getElementById('categoryChart');
        if (catCanvas) {
            if (categoryChartInstance) categoryChartInstance.destroy();
            const values = Object.values(catCounts);
            const hasData = values.some((v) => v > 0);
            categoryChartInstance = new Chart(catCanvas, {
                type: 'doughnut',
                data: {
                    labels: hasData
                        ? ['Makanan Berat', 'Camilan', 'Oleh-Oleh', 'Minuman Khas', 'Paket Hemat']
                        : ['Belum ada penjualan'],
                    datasets: [
                        {
                            data: hasData ? values : [1],
                            backgroundColor: hasData
                                ? ['#1F4E79', '#E65100', '#2E7D32', '#0284C7', '#D97706']
                                : ['#E2DDD4'],
                            borderWidth: 2,
                            borderColor: '#FFFFFF',
                        },
                    ],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { boxWidth: 12, font: { family: 'Inter', size: 11 } },
                        },
                    },
                },
            });
        }

        // Data Distribusi Status Pesanan
        const statusCounts = STATUS_LIST.map((st) => orders.filter((o) => o.status === st).length);
        const statusCanvas = document.getElementById('statusChart');
        if (statusCanvas) {
            if (statusChartInstance) statusChartInstance.destroy();
            statusChartInstance = new Chart(statusCanvas, {
                type: 'bar',
                data: {
                    labels: STATUS_LIST,
                    datasets: [
                        {
                            label: 'Jumlah Pesanan',
                            data: statusCounts,
                            backgroundColor: ['#E65100', '#D97706', '#0284C7', '#15803D', '#94A3B8'],
                            borderRadius: 8,
                            maxBarThickness: 42,
                        },
                    ],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { stepSize: 1, precision: 0 },
                            grid: { color: 'rgba(31, 78, 121, 0.08)' },
                        },
                        x: { grid: { display: false } },
                    },
                },
            });
        }
    }

    function getStatusBadgeClass(status) {
        switch (status) {
            case 'Baru':
                return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'Diproses':
                return 'bg-amber-100 text-amber-800 border-amber-200';
            case 'Siap Kirim':
                return 'bg-sky-100 text-sky-800 border-sky-200';
            case 'Selesai':
                return 'bg-emerald-100 text-emerald-800 border-emerald-200';
            case 'Batal':
                return 'bg-slate-200 text-slate-600 border-slate-300';
            default:
                return 'bg-cream text-navy border-navy/15';
        }
    }

    function renderRecentOrders() {
        const container = document.getElementById('recentOrdersList');
        if (!container) return;

        if (orders.length === 0) {
            container.innerHTML = `
                <div class="text-center py-8 bg-cream rounded-xl text-sm text-slate-600">
                    Belum ada pesanan masuk. Pesanan dari halaman pembeli atau input manual akan muncul di sini.
                </div>
            `;
            return;
        }

        container.innerHTML = orders
            .slice(0, 5)
            .map(
                (o) => `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-cream border border-navy/10">
                    <div>
                        <div class="flex flex-wrap items-center gap-2">
                            <strong class="font-heading text-navy text-sm">${escapeHtml(o.id)}</strong>
                            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeClass(o.status)}">${escapeHtml(o.status)}</span>
                            <span class="text-[11px] text-slate-500">${escapeHtml(formatDateTime(o.createdAt))}</span>
                        </div>
                        <p class="text-xs text-slate-600 mt-0.5">${escapeHtml(o.customerName)} • ${(o.items || []).length} jenis item • ${escapeHtml(o.deliveryMethod || '-')}</p>
                    </div>
                    <strong class="font-heading font-extrabold text-navy text-sm">${formatRupiah(o.total)}</strong>
                </div>
            `
            )
            .join('');
    }

    // 5. TAB PESANAN
    function buildFollowUpWaUrl(order) {
        const itemsText = (order.items || [])
            .map((it) => `- ${it.name} x${it.qty}`)
            .join('\n');
        const msg = [
            `Halo Kak *${order.customerName}*, kami dari *${storeConfig.brandName}*.`,
            `Update untuk pesanan *${order.id}* (${formatRupiah(order.total)}):`,
            itemsText,
            '',
            `Status saat ini: *${order.status}*.`,
            'Terima kasih sudah memesan kuliner khas Kepri!',
        ].join('\n');

        const targetWa = normalizeWa(order.customerWa);
        return targetWa
            ? `https://wa.me/${targetWa}?text=${encodeURIComponent(msg)}`
            : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    }

    function renderOrdersList() {
        const container = document.getElementById('ordersList');
        if (!container) return;

        const q = orderSearchQuery.trim().toLowerCase();
        const filtered = orders.filter((o) => {
            const matchStatus = activeOrderFilter === 'Semua' || o.status === activeOrderFilter;
            const matchQuery =
                q === '' ||
                (o.id || '').toLowerCase().includes(q) ||
                (o.customerName || '').toLowerCase().includes(q) ||
                (o.customerWa || '').toLowerCase().includes(q);
            return matchStatus && matchQuery;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="text-center py-12 bg-white rounded-2xl border border-navy/10 text-slate-600">
                    <p class="font-heading font-bold text-navy text-base mb-1">Tidak ada pesanan ditemukan</p>
                    <p class="text-sm">Coba ubah filter status atau tambahkan pesanan manual.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered
            .map((o) => {
                const itemsHtml = (o.items || [])
                    .map(
                        (it) => `
                        <li class="flex justify-between gap-2 text-xs sm:text-sm">
                            <span class="text-ink">${escapeHtml(it.name)} <strong>×${it.qty}</strong>${it.note ? ` <em class="text-accent">(${escapeHtml(it.note)})</em>` : ''}</span>
                            <span class="text-slate-600 shrink-0">${formatRupiah((Number(it.price) || 0) * (Number(it.qty) || 1))}</span>
                        </li>
                    `
                    )
                    .join('');

                const statusOptions = STATUS_LIST.map(
                    (st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`
                ).join('');

                return `
                <article class="bg-white rounded-2xl border border-navy/10 p-4 sm:p-5 shadow-sm space-y-3.5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-navy/10">
                        <div>
                            <div class="flex flex-wrap items-center gap-2">
                                <strong class="font-heading font-extrabold text-navy text-base">${escapeHtml(o.id)}</strong>
                                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeClass(o.status)}">${escapeHtml(o.status)}</span>
                                <span class="text-[11px] px-2 py-0.5 rounded-full bg-cream text-slate-600">${escapeHtml(o.source || 'Website')}</span>
                            </div>
                            <p class="text-xs text-slate-500 mt-1">${escapeHtml(formatDateTime(o.createdAt))} • <strong>${escapeHtml(o.customerName)}</strong>${o.customerWa ? ` (${escapeHtml(o.customerWa)})` : ''}</p>
                        </div>
                        <div class="text-left sm:text-right">
                            <span class="block text-[11px] text-slate-500">Total Pesanan</span>
                            <strong class="font-heading font-extrabold text-navy text-lg">${formatRupiah(o.total)}</strong>
                        </div>
                    </div>

                    <ul class="space-y-1.5 bg-cream rounded-xl p-3.5">${itemsHtml}</ul>

                    <div class="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                        <span><strong>Pengiriman:</strong> ${escapeHtml(o.deliveryMethod || '-')}</span>
                        <span><strong>Catatan/Alamat:</strong> ${escapeHtml(o.addressNote || '-')}</span>
                    </div>

                    <div class="pt-2 flex flex-wrap items-center justify-between gap-2.5">
                        <div class="flex items-center gap-2">
                            <label class="text-xs font-semibold text-slate-600">Status:</label>
                            <select data-order-status="${escapeHtml(o.id)}" class="px-3 py-1.5 text-xs font-heading font-bold bg-cream border border-navy/20 rounded-xl text-navy focus:outline-none focus:border-navy">
                                ${statusOptions}
                            </select>
                        </div>

                        <div class="flex flex-wrap gap-2">
                            <a href="${escapeHtml(buildFollowUpWaUrl(o))}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl text-xs font-heading font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition">
                                Follow-up WA
                            </a>
                            <button type="button" data-print-order="${escapeHtml(o.id)}" class="px-3.5 py-2 rounded-xl text-xs font-heading font-bold bg-navy hover:bg-navy-dark text-white transition">
                                Cetak Struk
                            </button>
                        </div>
                    </div>
                </article>
            `;
            })
            .join('');
    }

    function printOrderReceipt(orderId) {
        const order = orders.find((o) => o.id === orderId);
        const receiptEl = document.getElementById('printReceipt');
        if (!order || !receiptEl) return;

        const rows = (order.items || [])
            .map(
                (it) => `
                <tr>
                    <td style="padding:3px 0;">${escapeHtml(it.name)} x${it.qty}${it.note ? `<br><small>(${escapeHtml(it.note)})</small>` : ''}</td>
                    <td style="text-align:right;white-space:nowrap;vertical-align:top;padding:3px 0;">${formatRupiah((Number(it.price) || 0) * (Number(it.qty) || 1))}</td>
                </tr>
            `
            )
            .join('');

        receiptEl.innerHTML = `
            <div style="text-align:center;border-bottom:1px dashed #000;padding-bottom:8px;margin-bottom:8px;">
                <strong style="font-size:15px;">${escapeHtml(storeConfig.brandName)}</strong><br>
                <span>Kuliner &amp; Oleh-Oleh Khas Kepri</span><br>
                <span>WA: ${escapeHtml(storeConfig.whatsappNumber)}</span>
            </div>
            <div style="margin-bottom:8px;">
                <div>Kode: <strong>${escapeHtml(order.id)}</strong></div>
                <div>Tanggal: ${escapeHtml(formatDateTime(order.createdAt))}</div>
                <div>Pembeli: ${escapeHtml(order.customerName)}</div>
                <div>Kirim: ${escapeHtml(order.deliveryMethod || '-')}</div>
                <div>Status: ${escapeHtml(order.status)}</div>
            </div>
            <table style="width:100%;border-top:1px dashed #000;border-bottom:1px dashed #000;margin-bottom:8px;">
                <tbody>${rows}</tbody>
            </table>
            <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:bold;margin-bottom:10px;">
                <span>TOTAL</span>
                <span>${formatRupiah(order.total)}</span>
            </div>
            <div style="text-align:center;border-top:1px dashed #000;padding-top:8px;">
                Terima kasih telah berbelanja di<br><strong>${escapeHtml(storeConfig.brandName)}</strong>!
            </div>
        `;

        window.print();
    }

    // Filter & Search Pesanan
    const orderStatusFilters = document.getElementById('orderStatusFilters');
    if (orderStatusFilters) {
        orderStatusFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('.order-filter-btn');
            if (!btn) return;
            activeOrderFilter = btn.getAttribute('data-status') || 'Semua';
            orderStatusFilters.querySelectorAll('.order-filter-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderOrdersList();
        });
    }

    const orderSearch = document.getElementById('orderSearch');
    if (orderSearch) {
        orderSearch.addEventListener('input', (e) => {
            orderSearchQuery = e.target.value;
            renderOrdersList();
        });
    }

    // Modal Tambah Pesanan Manual
    const manualOrderModal = document.getElementById('manualOrderModal');
    const manualOrderForm = document.getElementById('manualOrderForm');
    const moProductSelect = document.getElementById('moProduct');

    function populateManualOrderProducts() {
        if (!moProductSelect) return;
        const all = [...menuItems, ...bundles];
        moProductSelect.innerHTML = all
            .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${formatRupiah(p.price)}</option>`)
            .join('');
    }

    function openManualOrderModal() {
        populateManualOrderProducts();
        manualOrderModal?.classList.remove('hidden');
    }

    function closeManualOrderModal() {
        manualOrderModal?.classList.add('hidden');
        manualOrderForm?.reset();
    }

    ['openManualOrderBtn', 'quickManualOrderBtn'].forEach((id) => {
        document.getElementById(id)?.addEventListener('click', openManualOrderModal);
    });
    ['closeManualOrderBtn', 'cancelManualOrderBtn'].forEach((id) => {
        document.getElementById(id)?.addEventListener('click', closeManualOrderModal);
    });

    if (manualOrderForm) {
        manualOrderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const custName = (document.getElementById('moCustName')?.value || '').trim();
            const custWa = normalizeWa(document.getElementById('moCustWa')?.value || '');
            const productId = moProductSelect?.value || '';
            const qty = Math.max(1, Number(document.getElementById('moQty')?.value) || 1);
            const delivery = document.getElementById('moDelivery')?.value || 'Ambil Sendiri di Toko';
            const status = document.getElementById('moStatus')?.value || 'Baru';
            const note = (document.getElementById('moNote')?.value || '').trim();

            const all = [...menuItems, ...bundles];
            const product = all.find((p) => p.id === productId);
            if (!custName || !product) return;

            const now = new Date();
            const code = `DMK-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
            const total = (Number(product.price) || 0) * qty;

            orders.unshift({
                id: code,
                createdAt: now.toISOString(),
                customerName: custName,
                customerWa: custWa,
                deliveryMethod: delivery,
                addressNote: note || '-',
                items: [
                    {
                        id: product.id,
                        name: product.name,
                        category: product.category || 'berat',
                        price: Number(product.price) || 0,
                        qty,
                        note: '',
                    },
                ],
                total,
                status,
                source: 'Manual',
            });

            writeJSON(STORAGE_KEYS.orders, orders);
            closeManualOrderModal();
            renderAll();
            switchTab('pesanan');
            showToast(`Pesanan manual ${code} ditambahkan.`);
        });
    }

    // 6. TAB KELOLA MENU & STOK
    function renderSellerMenuList() {
        const container = document.getElementById('sellerMenuList');
        if (!container) return;

        const combined = [
            ...menuItems.map((m) => ({ ...m, _type: 'menu' })),
            ...bundles.map((b) => ({ ...b, category: 'paket', categoryLabel: 'Paket Hemat', _type: 'bundle' })),
        ];

        const filtered = combined.filter((item) => activeMenuCat === 'semua' || item.category === activeMenuCat);

        if (filtered.length === 0) {
            container.innerHTML = '<div class="col-span-full text-center py-10 bg-white rounded-2xl border border-navy/10 text-sm text-slate-600">Belum ada menu pada kategori ini.</div>';
            return;
        }

        container.innerHTML = filtered
            .map((item) => {
                const available = item.inStock !== false;
                return `
                <article class="bg-white rounded-2xl border border-navy/10 p-4 shadow-sm flex gap-3.5 items-start">
                    <img src="${escapeHtml(item.image || 'assets/images/mie-tarempa.jpg')}" alt="${escapeHtml(item.name)}" class="w-20 h-20 rounded-xl object-cover shrink-0 bg-cream ${available ? '' : 'grayscale opacity-70'}">
                    <div class="flex-1 min-w-0">
                        <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0">
                                <span class="text-[11px] font-semibold text-accent">${escapeHtml(item.categoryLabel || CATEGORY_LABELS[item.category] || 'Menu')}</span>
                                <h3 class="font-heading font-bold text-navy text-sm sm:text-base truncate">${escapeHtml(item.name)}</h3>
                            </div>
                            <strong class="font-heading font-extrabold text-navy text-sm shrink-0">${formatRupiah(item.price)}</strong>
                        </div>
                        <p class="text-xs text-slate-500 line-clamp-2 mt-0.5 mb-3">${escapeHtml(item.desc || '')}</p>

                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" data-toggle-stock="${escapeHtml(item.id)}" data-item-type="${item._type}" class="px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition ${
                                available
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                    : 'bg-slate-200 text-slate-700 border border-slate-300 hover:bg-slate-300'
                            }">
                                ${available ? '✓ Tersedia' : '× Habis'}
                            </button>
                            <button type="button" data-edit-item="${escapeHtml(item.id)}" data-item-type="${item._type}" class="px-3 py-1.5 rounded-lg text-xs font-heading font-bold bg-cream hover:bg-navy hover:text-white text-navy transition">
                                Edit
                            </button>
                            <button type="button" data-delete-item="${escapeHtml(item.id)}" data-item-type="${item._type}" class="px-3 py-1.5 rounded-lg text-xs font-heading font-bold bg-red-50 hover:bg-red-600 hover:text-white text-red-700 transition">
                                Hapus
                            </button>
                        </div>
                    </div>
                </article>
            `;
            })
            .join('');
    }

    const menuCatFilters = document.getElementById('menuCatFilters');
    if (menuCatFilters) {
        menuCatFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('.menu-cat-btn');
            if (!btn) return;
            activeMenuCat = btn.getAttribute('data-cat') || 'semua';
            menuCatFilters.querySelectorAll('.menu-cat-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderSellerMenuList();
        });
    }

    // Modal Tambah / Edit Menu
    const menuFormModal = document.getElementById('menuFormModal');
    const menuForm = document.getElementById('menuForm');
    const menuModalTitle = document.getElementById('menuModalTitle');

    function openMenuFormModal(item = null, type = 'menu') {
        if (!menuFormModal) return;
        document.getElementById('mfId').value = item ? item.id : '';
        document.getElementById('mfType').value = type;
        document.getElementById('mfName').value = item ? item.name : '';
        document.getElementById('mfCategory').value = item ? (item.category || (type === 'bundle' ? 'paket' : 'berat')) : 'berat';
        document.getElementById('mfPrice').value = item ? item.price : '';
        document.getElementById('mfOrigin').value = item ? (item.origin || 'Khas Kepri') : 'Khas Kepri';
        document.getElementById('mfUnit').value = item ? (item.unit || 'per porsi') : 'per porsi';
        document.getElementById('mfBadge').value = item ? (item.badge || '') : '';
        document.getElementById('mfImage').value = item ? (item.image || 'assets/images/mie-tarempa.jpg') : 'assets/images/mie-tarempa.jpg';
        document.getElementById('mfDesc').value = item ? (item.desc || '') : '';
        document.getElementById('mfInStock').checked = item ? item.inStock !== false : true;

        if (menuModalTitle) menuModalTitle.textContent = item ? 'Edit Menu / Paket' : 'Tambah Menu Baru';
        menuFormModal.classList.remove('hidden');
    }

    function closeMenuFormModal() {
        menuFormModal?.classList.add('hidden');
        menuForm?.reset();
    }

    document.getElementById('openAddMenuBtn')?.addEventListener('click', () => openMenuFormModal(null, 'menu'));
    ['closeMenuFormBtn', 'cancelMenuFormBtn'].forEach((id) => {
        document.getElementById(id)?.addEventListener('click', closeMenuFormModal);
    });

    if (menuForm) {
        menuForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const existingId = document.getElementById('mfId').value.trim();
            const oldType = document.getElementById('mfType').value;
            const name = document.getElementById('mfName').value.trim();
            const category = document.getElementById('mfCategory').value;
            const price = Math.max(0, Number(document.getElementById('mfPrice').value) || 0);
            const origin = document.getElementById('mfOrigin').value.trim() || 'Khas Kepri';
            const unit = document.getElementById('mfUnit').value.trim() || 'per porsi';
            const badge = document.getElementById('mfBadge').value.trim();
            const image = document.getElementById('mfImage').value.trim() || 'assets/images/mie-tarempa.jpg';
            const desc = document.getElementById('mfDesc').value.trim();
            const inStock = document.getElementById('mfInStock').checked;

            if (!name || price <= 0) return;

            const isBundle = category === 'paket';
            const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);

            if (existingId) {
                if (oldType === 'bundle') {
                    const idx = bundles.findIndex((b) => b.id === existingId);
                    if (idx !== -1) {
                        bundles[idx] = { ...bundles[idx], name, category: 'paket', categoryLabel: 'Paket Hemat', price, badge, image, desc, inStock };
                        writeJSON(STORAGE_KEYS.bundles, bundles);
                    }
                } else {
                    const idx = menuItems.findIndex((m) => m.id === existingId);
                    if (idx !== -1) {
                        menuItems[idx] = {
                            ...menuItems[idx],
                            name,
                            category: isBundle ? 'berat' : category,
                            categoryLabel: CATEGORY_LABELS[isBundle ? 'berat' : category] || 'Menu',
                            origin,
                            price,
                            unit,
                            badge,
                            image,
                            desc,
                            inStock,
                        };
                        writeJSON(STORAGE_KEYS.menu, menuItems);
                    }
                }
                showToast(`"${name}" berhasil diperbarui.`);
            } else if (isBundle) {
                bundles.push({
                    id: slug,
                    name,
                    category: 'paket',
                    categoryLabel: 'Paket Hemat',
                    price,
                    normalPrice: Math.round(price * 1.15),
                    badge: badge || 'Paket Baru',
                    featured: false,
                    image,
                    desc,
                    items: [desc],
                    inStock,
                });
                writeJSON(STORAGE_KEYS.bundles, bundles);
                showToast(`Paket "${name}" ditambahkan.`);
            } else {
                menuItems.push({
                    id: slug,
                    name,
                    category,
                    categoryLabel: CATEGORY_LABELS[category] || 'Menu',
                    origin,
                    price,
                    unit,
                    badge,
                    image,
                    desc,
                    ingredients: desc,
                    spice: 'Rasa Asli Melayu Kepri',
                    serving: 'Disiapkan segar saat dipesan',
                    inStock,
                });
                writeJSON(STORAGE_KEYS.menu, menuItems);
                showToast(`Menu "${name}" ditambahkan.`);
            }

            closeMenuFormModal();
            renderAll();
        });
    }

    // Reset ke Data Default
    document.getElementById('resetDefaultBtn')?.addEventListener('click', () => {
        if (!window.confirm('Reset seluruh daftar menu, paket, dan status stok kembali ke data default? (Riwayat pesanan tetap aman)')) {
            return;
        }
        menuItems = DEFAULT_MENU_ITEMS.map((m) => ({ ...m }));
        bundles = DEFAULT_BUNDLES.map((b) => ({ ...b }));
        writeJSON(STORAGE_KEYS.menu, menuItems);
        writeJSON(STORAGE_KEYS.bundles, bundles);
        renderAll();
        showToast('Daftar menu & stok dikembalikan ke default.');
    });

    // 7. TAB PENGATURAN & LAPORAN
    function fillSettingsForm() {
        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val;
        };
        setVal('setBrandName', storeConfig.brandName || DEFAULT_STORE_CONFIG.brandName);
        setVal('setWaNumber', storeConfig.whatsappNumber || DEFAULT_STORE_CONFIG.whatsappNumber);
        setVal('setOpenHours', storeConfig.openHours || DEFAULT_STORE_CONFIG.openHours);
        setVal('setIsOpen', String(storeConfig.isOpen !== false));
        setVal('setSellerPin', storeConfig.sellerPin || DEFAULT_STORE_CONFIG.sellerPin);
    }

    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const brandName = document.getElementById('setBrandName').value.trim() || DEFAULT_STORE_CONFIG.brandName;
            const waRaw = document.getElementById('setWaNumber').value.trim();
            const waClean = normalizeWa(waRaw) || DEFAULT_STORE_CONFIG.whatsappNumber;
            const openHours = document.getElementById('setOpenHours').value.trim() || DEFAULT_STORE_CONFIG.openHours;
            const isOpen = document.getElementById('setIsOpen').value === 'true';
            const pin = document.getElementById('setSellerPin').value.trim();

            if (pin.length < 4) {
                showToast('PIN penjual minimal 4 digit.');
                return;
            }

            storeConfig = {
                ...storeConfig,
                brandName,
                whatsappNumber: waClean,
                openHours,
                isOpen,
                sellerPin: pin,
            };
            writeJSON(STORAGE_KEYS.config, storeConfig);
            renderHeader();
            showToast('Pengaturan toko disimpan & tersinkron ke halaman pembeli.');
        });
    }

    // Export CSV
    document.getElementById('exportCsvBtn')?.addEventListener('click', () => {
        if (orders.length === 0) {
            showToast('Belum ada data pesanan untuk diekspor.');
            return;
        }
        const headers = ['Kode Pesanan', 'Waktu', 'Nama Pembeli', 'No WA', 'Pengiriman', 'Item', 'Total (Rp)', 'Status', 'Sumber', 'Catatan'];
        const csvEscape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

        const rows = orders.map((o) => {
            const itemsSummary = (o.items || []).map((it) => `${it.name} x${it.qty}`).join('; ');
            return [
                o.id,
                formatDateTime(o.createdAt),
                o.customerName,
                o.customerWa || '-',
                o.deliveryMethod || '-',
                itemsSummary,
                o.total,
                o.status,
                o.source || 'Website',
                o.addressNote || '-',
            ]
                .map(csvEscape)
                .join(',');
        });

        const csvContent = '\uFEFF' + [headers.map(csvEscape).join(','), ...rows].join('\r\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pesanan-dapur-melayu-kepri-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Laporan CSV berhasil diunduh.');
    });

    // Backup JSON
    document.getElementById('backupJsonBtn')?.addEventListener('click', () => {
        const payload = {
            exportedAt: new Date().toISOString(),
            storeConfig,
            menuItems,
            bundles,
            orders,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup-dapur-melayu-kepri-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Backup JSON berhasil diunduh.');
    });

    // Restore JSON
    document.getElementById('restoreJsonInput')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result || '{}'));
                if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
                if (parsed.storeConfig) {
                    storeConfig = { ...DEFAULT_STORE_CONFIG, ...parsed.storeConfig };
                    writeJSON(STORAGE_KEYS.config, storeConfig);
                }
                if (Array.isArray(parsed.menuItems) && parsed.menuItems.length > 0) {
                    menuItems = parsed.menuItems;
                    writeJSON(STORAGE_KEYS.menu, menuItems);
                }
                if (Array.isArray(parsed.bundles) && parsed.bundles.length > 0) {
                    bundles = parsed.bundles;
                    writeJSON(STORAGE_KEYS.bundles, bundles);
                }
                if (Array.isArray(parsed.orders)) {
                    orders = parsed.orders;
                    writeJSON(STORAGE_KEYS.orders, orders);
                }
                renderAll();
                showToast('Data berhasil di-restore dari file JSON.');
            } catch {
                showToast('File JSON tidak valid. Pastikan memakai file hasil Backup JSON.');
            } finally {
                e.target.value = '';
            }
        };
        reader.readAsText(file);
    });

    // 8. DELEGASI EVENT (Update Status, Print, Toggle Stok, Edit/Hapus Menu)
    document.addEventListener('change', (e) => {
        const statusSel = e.target.closest('[data-order-status]');
        if (statusSel) {
            const orderId = statusSel.getAttribute('data-order-status');
            const newStatus = statusSel.value;
            const order = orders.find((o) => o.id === orderId);
            if (order) {
                order.status = newStatus;
                writeJSON(STORAGE_KEYS.orders, orders);
                renderAll();
                showToast(`Status ${orderId} diubah menjadi "${newStatus}".`);
            }
        }
    });

    document.addEventListener('click', (e) => {
        const printBtn = e.target.closest('[data-print-order]');
        if (printBtn) {
            printOrderReceipt(printBtn.getAttribute('data-print-order'));
            return;
        }

        const stockBtn = e.target.closest('[data-toggle-stock]');
        if (stockBtn) {
            const id = stockBtn.getAttribute('data-toggle-stock');
            const type = stockBtn.getAttribute('data-item-type');
            if (type === 'bundle') {
                const target = bundles.find((b) => b.id === id);
                if (target) {
                    target.inStock = target.inStock === false;
                    writeJSON(STORAGE_KEYS.bundles, bundles);
                    renderAll();
                    showToast(`${target.name}: ${target.inStock ? 'Tersedia' : 'Habis'}`);
                }
            } else {
                const target = menuItems.find((m) => m.id === id);
                if (target) {
                    target.inStock = target.inStock === false;
                    writeJSON(STORAGE_KEYS.menu, menuItems);
                    renderAll();
                    showToast(`${target.name}: ${target.inStock ? 'Tersedia' : 'Habis'}`);
                }
            }
            return;
        }

        const editBtn = e.target.closest('[data-edit-item]');
        if (editBtn) {
            const id = editBtn.getAttribute('data-edit-item');
            const type = editBtn.getAttribute('data-item-type');
            const target = type === 'bundle' ? bundles.find((b) => b.id === id) : menuItems.find((m) => m.id === id);
            if (target) openMenuFormModal(target, type);
            return;
        }

        const delBtn = e.target.closest('[data-delete-item]');
        if (delBtn) {
            const id = delBtn.getAttribute('data-delete-item');
            const type = delBtn.getAttribute('data-item-type');
            const target = type === 'bundle' ? bundles.find((b) => b.id === id) : menuItems.find((m) => m.id === id);
            if (!target) return;
            if (!window.confirm(`Hapus "${target.name}" dari daftar toko?`)) return;

            if (type === 'bundle') {
                bundles = bundles.filter((b) => b.id !== id);
                writeJSON(STORAGE_KEYS.bundles, bundles);
            } else {
                menuItems = menuItems.filter((m) => m.id !== id);
                writeJSON(STORAGE_KEYS.menu, menuItems);
            }
            renderAll();
            showToast(`"${target.name}" dihapus.`);
        }
    });

    // Sinkron real-time jika pembeli mengirim pesanan baru dari tab index.html
    window.addEventListener('storage', (e) => {
        if (Object.values(STORAGE_KEYS).includes(e.key)) {
            loadAllData();
            if (sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1') {
                renderAll();
            }
        }
    });

    function renderAll() {
        renderHeader();
        renderKPIs();
        renderRecentOrders();
        renderOrdersList();
        renderSellerMenuList();
        fillSettingsForm();
        if (activeTab === 'ringkasan') {
            renderCharts();
        }
    }

    // Inisialisasi awal
    loadAllData();
    if (sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1') {
        unlockDashboard();
    } else {
        pinInput?.focus();
    }
})();
