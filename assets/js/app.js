(() => {
    'use strict';

    // Kunci localStorage bersama dengan Portal Penjual (seller.js)
    const STORAGE_KEYS = {
        config: 'dmk_store_config_v1',
        menu: 'dmk_menu_items_v1',
        bundles: 'dmk_bundles_v1',
        orders: 'dmk_orders_v1',
        cart: 'dmk_cart_v1',
    };

    // Data Default Toko (fallback jika belum diubah oleh penjual)
    const DEFAULT_STORE_CONFIG = {
        brandName: 'Dapur Melayu Kepri',
        whatsappNumber: '628XXXXXXXXXX',
        defaultWaText: 'Halo Dapur Melayu Kepri, saya mau tanya menu dan stok hari ini.',
        openHours: 'Setiap Hari, 08.00 – 21.00 WIB',
        isOpen: true,
        sellerPin: '123456',
    };

    // Data Default Menu Makanan Khas Kepulauan Riau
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

    // Data Default Paket Hemat & Oleh-Oleh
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

    // Helper baca/tulis localStorage aman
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
            // Abaikan jika penyimpanan diblokir browser
        }
    }

    // Muat data aktif dari localStorage (sinkron dengan seller.html)
    let STORE_CONFIG = { ...DEFAULT_STORE_CONFIG, ...readJSON(STORAGE_KEYS.config, {}) };
    let MENU_ITEMS = readJSON(STORAGE_KEYS.menu, null);
    if (!Array.isArray(MENU_ITEMS) || MENU_ITEMS.length === 0) {
        MENU_ITEMS = DEFAULT_MENU_ITEMS.map((item) => ({ ...item }));
    }
    let BUNDLES = readJSON(STORAGE_KEYS.bundles, null);
    if (!Array.isArray(BUNDLES) || BUNDLES.length === 0) {
        BUNDLES = DEFAULT_BUNDLES.map((pkg) => ({ ...pkg }));
    }
    let ALL_PRODUCTS = [...MENU_ITEMS, ...BUNDLES];

    function syncFromStorage() {
        STORE_CONFIG = { ...DEFAULT_STORE_CONFIG, ...readJSON(STORAGE_KEYS.config, {}) };
        const storedMenu = readJSON(STORAGE_KEYS.menu, null);
        MENU_ITEMS = Array.isArray(storedMenu) && storedMenu.length > 0
            ? storedMenu
            : DEFAULT_MENU_ITEMS.map((item) => ({ ...item }));
        const storedBundles = readJSON(STORAGE_KEYS.bundles, null);
        BUNDLES = Array.isArray(storedBundles) && storedBundles.length > 0
            ? storedBundles
            : DEFAULT_BUNDLES.map((pkg) => ({ ...pkg }));
        ALL_PRODUCTS = [...MENU_ITEMS, ...BUNDLES];

        applyStoreConfig();
        updateCategoryCounts();
        renderMenu();
        renderBundles();
    }

    // State Aplikasi
    let activeCategory = 'semua';
    let searchQuery = '';
    let cart = readJSON(STORAGE_KEYS.cart, []);
    if (!Array.isArray(cart)) cart = [];

    // Elemen DOM
    const menuGrid = document.getElementById('menuGrid');
    const menuEmpty = document.getElementById('menuEmpty');
    const bundleGrid = document.getElementById('bundleGrid');
    const menuSearch = document.getElementById('menuSearch');
    const categoryFilters = document.getElementById('categoryFilters');
    const storeClosedBanner = document.getElementById('storeClosedBanner');
    const footerOpenHours = document.getElementById('footerOpenHours');
    const checkoutSubmitBtn = document.getElementById('checkoutSubmitBtn');

    const cartBackdrop = document.getElementById('cartDrawerBackdrop');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const drawerTotal = document.getElementById('drawerTotal');
    const navCartCount = document.getElementById('navCartCount');
    const mobileCartCount = document.getElementById('mobileCartCount');
    const floatingCartBar = document.getElementById('floatingCartBar');
    const floatingCartCount = document.getElementById('floatingCartCount');
    const floatingCartTotal = document.getElementById('floatingCartTotal');
    const toastEl = document.getElementById('toast');

    const formatRupiah = (angka) => 'Rp' + Math.round(Number(angka) || 0).toLocaleString('id-ID');

    const escapeHtml = (str) =>
        String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

    function normalizeWaNumber(raw) {
        const digits = String(raw || '').replace(/[^0-9]/g, '');
        if (!digits) return '';
        if (digits.startsWith('0')) return '62' + digits.slice(1);
        return digits;
    }

    function applyStoreConfig() {
        const directWaBtn = document.getElementById('directWaBtn');
        if (directWaBtn) {
            directWaBtn.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(STORE_CONFIG.defaultWaText)}`;
        }
        if (footerOpenHours) {
            footerOpenHours.textContent = `Jam Buka: ${STORE_CONFIG.openHours || DEFAULT_STORE_CONFIG.openHours}`;
        }
        const isOpen = STORE_CONFIG.isOpen !== false;
        if (storeClosedBanner) {
            storeClosedBanner.classList.toggle('hidden', isOpen);
        }
        if (checkoutSubmitBtn) {
            checkoutSubmitBtn.textContent = isOpen
                ? 'Kirim Pesanan via WhatsApp'
                : 'Kirim Pre-Order via WhatsApp (Toko Tutup)';
        }
    }

    function updateCategoryCounts() {
        if (!categoryFilters) return;
        const allBtn = categoryFilters.querySelector('[data-category="semua"]');
        if (allBtn) {
            allBtn.textContent = `Semua (${MENU_ITEMS.length})`;
        }
    }

    let toastTimer = null;
    function showToast(text) {
        if (!toastEl) return;
        toastEl.textContent = text;
        toastEl.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.add('hidden');
        }, 2400);
    }

    // Render Menu Grid
    function renderMenu() {
        if (!menuGrid || !menuEmpty) return;

        const filtered = MENU_ITEMS.filter((item) => {
            const matchCategory = activeCategory === 'semua' || item.category === activeCategory;
            const q = searchQuery.trim().toLowerCase();
            const matchQuery =
                q === '' ||
                (item.name || '').toLowerCase().includes(q) ||
                (item.desc || '').toLowerCase().includes(q) ||
                (item.origin || '').toLowerCase().includes(q);
            return matchCategory && matchQuery;
        });

        if (filtered.length === 0) {
            menuGrid.innerHTML = '';
            menuEmpty.classList.remove('hidden');
            return;
        }

        menuEmpty.classList.add('hidden');
        menuGrid.innerHTML = filtered
            .map((item) => {
                const available = item.inStock !== false;
                return `
                <article data-open-id="${escapeHtml(item.id)}" role="button" tabindex="0" aria-label="Lihat detail ${escapeHtml(item.name)}" class="cursor-pointer bg-cream rounded-2xl border border-navy/10 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-navy/25 transition-all group ${available ? '' : 'opacity-80'}">
                    <div>
                        <div class="relative aspect-[4/3] bg-cream-dark overflow-hidden">
                            <img src="${escapeHtml(item.image || 'assets/images/mie-tarempa.jpg')}" alt="${escapeHtml(item.name)}" loading="lazy" class="w-full h-full object-cover ${available ? 'group-hover:scale-105' : 'grayscale'} transition-transform duration-300">
                            <div class="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                                <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-navy shadow-sm">${escapeHtml(item.origin || 'Khas Kepri')}</span>
                                ${
                                    !available
                                        ? '<span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800 text-white shadow-sm">Stok Habis</span>'
                                        : item.badge
                                            ? `<span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-accent text-white shadow-sm">${escapeHtml(item.badge)}</span>`
                                            : ''
                                }
                            </div>
                            <span class="absolute bottom-2.5 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-navy/85 text-white opacity-0 group-hover:opacity-100 transition-opacity">Lihat Detail</span>
                        </div>
                        <div class="p-5 pb-3">
                            <h3 class="font-heading font-bold text-navy group-hover:text-accent transition-colors text-lg leading-snug mb-1.5">${escapeHtml(item.name)}</h3>
                            <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(item.desc)}</p>
                        </div>
                    </div>
                    <div class="px-5 pb-5 pt-3 border-t border-navy/10 flex items-center justify-between gap-3">
                        <div>
                            <span class="block font-heading font-extrabold text-navy text-lg leading-tight">${formatRupiah(item.price)}</span>
                            <span class="text-xs text-slate-500">${escapeHtml(item.unit || 'per porsi')}</span>
                        </div>
                        ${
                            available
                                ? `<button type="button" data-add-id="${escapeHtml(item.id)}" class="bg-accent hover:bg-accent-hover text-white font-heading font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition shadow-sm">+ Tambah</button>`
                                : `<button type="button" disabled class="bg-slate-300 text-slate-600 font-heading font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl cursor-not-allowed">Habis</button>`
                        }
                    </div>
                </article>
            `;
            })
            .join('');
    }

    // Render Paket Hemat
    function renderBundles() {
        if (!bundleGrid) return;
        bundleGrid.innerHTML = BUNDLES.map((pkg) => {
            const available = pkg.inStock !== false;
            const itemsList = Array.isArray(pkg.items) ? pkg.items : [];
            return `
            <article data-open-id="${escapeHtml(pkg.id)}" role="button" tabindex="0" aria-label="Lihat detail ${escapeHtml(pkg.name)}" class="cursor-pointer rounded-3xl overflow-hidden flex flex-col justify-between bg-white hover:shadow-xl transition-all group ${
                pkg.featured ? 'border-2 border-accent shadow-xl relative' : 'border border-navy/10 shadow-sm'
            } ${available ? '' : 'opacity-80'}">
                <div>
                    <div class="relative aspect-[16/10] bg-cream overflow-hidden">
                        <img src="${escapeHtml(pkg.image || 'assets/images/paket-oleholeh-hero.jpg')}" alt="${escapeHtml(pkg.name)}" loading="lazy" class="w-full h-full object-cover ${available ? '' : 'grayscale'}">
                        <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                            <span class="text-xs font-heading font-bold px-3 py-1 rounded-full shadow-sm ${
                                !available
                                    ? 'bg-slate-800 text-white'
                                    : pkg.featured
                                        ? 'bg-accent text-white'
                                        : 'bg-white/95 text-navy'
                            }">${available ? escapeHtml(pkg.badge || 'Paket Hemat') : 'Stok Habis'}</span>
                            ${
                                pkg.normalPrice
                                    ? `<span class="text-xs font-semibold text-slate-700 bg-white/95 px-2.5 py-1 rounded-full line-through shadow-sm">${formatRupiah(pkg.normalPrice)}</span>`
                                    : ''
                            }
                        </div>
                    </div>
                    <div class="p-6 pb-2">
                        <h3 class="font-heading font-extrabold text-navy text-xl mb-1.5">${escapeHtml(pkg.name)}</h3>
                        <p class="text-sm text-slate-600 mb-4">${escapeHtml(pkg.desc)}</p>
                        <div class="font-heading font-extrabold text-3xl text-navy mb-5">${formatRupiah(pkg.price)}</div>
                        <ul class="space-y-2.5 text-sm text-ink mb-6">
                            ${itemsList
                                .map(
                                    (line) =>
                                        `<li class="flex items-start gap-2"><span class="text-accent font-bold">✓</span><span>${escapeHtml(line)}</span></li>`
                                )
                                .join('')}
                        </ul>
                    </div>
                </div>
                <div class="px-6 pb-6">
                    ${
                        available
                            ? `<button type="button" data-add-id="${escapeHtml(pkg.id)}" class="w-full py-3 px-4 rounded-xl font-heading font-bold text-sm transition ${
                                  pkg.featured
                                      ? 'bg-accent hover:bg-accent-hover text-white shadow-sm'
                                      : 'bg-cream hover:bg-navy hover:text-white text-navy border border-navy/20'
                              }">+ Pilih ${escapeHtml(pkg.name)}</button>`
                            : `<button type="button" disabled class="w-full py-3 px-4 rounded-xl font-heading font-bold text-sm bg-slate-200 text-slate-500 cursor-not-allowed">Stok Sedang Habis</button>`
                    }
                </div>
            </article>
        `;
        }).join('');
    }

    // Operasi Keranjang
    function addToCart(productId, qtyToAdd = 1, note = '') {
        const product = ALL_PRODUCTS.find((p) => p.id === productId);
        if (!product) return;
        if (product.inStock === false) {
            showToast(`Maaf, "${product.name}" sedang habis.`);
            return;
        }

        const cleanNote = note.trim();
        const existing = cart.find((item) => item.id === productId && (item.note || '') === cleanNote);
        if (existing) {
            existing.qty += qtyToAdd;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                category: product.category || 'paket',
                price: Number(product.price) || 0,
                qty: qtyToAdd,
                note: cleanNote,
            });
        }
        writeJSON(STORAGE_KEYS.cart, cart);
        renderCart();
        showToast(`${qtyToAdd}× "${product.name}" ditambahkan ke keranjang`);
    }

    function updateQty(index, delta) {
        if (index < 0 || index >= cart.length) return;
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        writeJSON(STORAGE_KEYS.cart, cart);
        renderCart();
    }

    function getCartTotals() {
        return cart.reduce(
            (acc, item) => {
                acc.count += item.qty;
                acc.total += item.price * item.qty;
                return acc;
            },
            { count: 0, total: 0 }
        );
    }

    function renderCart() {
        const { count, total } = getCartTotals();

        if (navCartCount) navCartCount.textContent = String(count);
        if (mobileCartCount) mobileCartCount.textContent = String(count);
        if (drawerTotal) drawerTotal.textContent = formatRupiah(total);

        if (floatingCartBar && floatingCartCount && floatingCartTotal) {
            if (count > 0) {
                floatingCartBar.classList.remove('hidden');
                floatingCartCount.textContent = `${count} item di keranjang`;
                floatingCartTotal.textContent = formatRupiah(total);
            } else {
                floatingCartBar.classList.add('hidden');
            }
        }

        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="text-center py-12 text-slate-500">
                    <p class="font-heading font-bold text-navy text-base mb-1">Keranjang masih kosong</p>
                    <p class="text-sm">Tambahkan makanan atau paket oleh-oleh Kepri pilihan Anda terlebih dahulu.</p>
                </div>
            `;
            return;
        }

        cartItemsContainer.innerHTML = cart
            .map(
                (item, idx) => `
                <div class="bg-cream rounded-xl p-3.5 border border-navy/10 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                        <p class="font-heading font-bold text-navy text-sm truncate">${escapeHtml(item.name)}</p>
                        ${item.note ? `<p class="text-[11px] text-accent truncate">Catatan: ${escapeHtml(item.note)}</p>` : ''}
                        <p class="text-xs text-slate-600">${formatRupiah(item.price)} × ${item.qty} = <strong class="text-ink">${formatRupiah(item.price * item.qty)}</strong></p>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" data-qty-idx="${idx}" data-delta="-1" class="w-7 h-7 rounded-lg bg-white border border-navy/15 text-navy font-bold hover:bg-navy hover:text-white transition" aria-label="Kurangi jumlah">−</button>
                        <span class="w-6 text-center text-sm font-bold text-ink">${item.qty}</span>
                        <button type="button" data-qty-idx="${idx}" data-delta="1" class="w-7 h-7 rounded-lg bg-white border border-navy/15 text-navy font-bold hover:bg-navy hover:text-white transition" aria-label="Tambah jumlah">+</button>
                    </div>
                </div>
            `
            )
            .join('');
    }

    function openCart() {
        if (!cartBackdrop) return;
        cartBackdrop.classList.remove('hidden');
        document.body.classList.add('drawer-open');
    }

    function closeCart() {
        if (!cartBackdrop) return;
        cartBackdrop.classList.add('hidden');
        if (menuModalBackdrop?.classList.contains('hidden')) {
            document.body.classList.remove('drawer-open');
        }
    }

    // Modal Detail Menu (Clickable 1 per 1)
    const menuModalBackdrop = document.getElementById('menuModalBackdrop');
    const closeMenuModalBtn = document.getElementById('closeMenuModalBtn');
    const modalImage = document.getElementById('modalImage');
    const modalOrigin = document.getElementById('modalOrigin');
    const modalBadge = document.getElementById('modalBadge');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalUnit = document.getElementById('modalUnit');
    const modalDesc = document.getElementById('modalDesc');
    const modalIngredients = document.getElementById('modalIngredients');
    const modalSpice = document.getElementById('modalSpice');
    const modalServing = document.getElementById('modalServing');
    const modalNote = document.getElementById('modalNote');
    const modalQtyMinus = document.getElementById('modalQtyMinus');
    const modalQtyPlus = document.getElementById('modalQtyPlus');
    const modalQtyValue = document.getElementById('modalQtyValue');
    const modalSubtotal = document.getElementById('modalSubtotal');
    const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
    const modalDirectWaBtn = document.getElementById('modalDirectWaBtn');

    let selectedProduct = null;
    let modalQty = 1;

    function updateModalPricing() {
        if (!selectedProduct) return;
        const subtotal = selectedProduct.price * modalQty;
        const available = selectedProduct.inStock !== false;
        if (modalQtyValue) modalQtyValue.textContent = String(modalQty);
        if (modalSubtotal) modalSubtotal.textContent = formatRupiah(subtotal);

        if (modalAddToCartBtn) {
            modalAddToCartBtn.disabled = !available;
            modalAddToCartBtn.classList.toggle('opacity-50', !available);
            modalAddToCartBtn.classList.toggle('cursor-not-allowed', !available);
            modalAddToCartBtn.innerHTML = available
                ? `+ Tambah ke Keranjang (<span id="modalSubtotal">${formatRupiah(subtotal)}</span>)`
                : 'Stok Sedang Habis';
        }

        if (modalDirectWaBtn) {
            const noteText = (modalNote?.value || '').trim();
            const waText = [
                `Halo *${STORE_CONFIG.brandName}*, saya ingin memesan:`,
                `- ${selectedProduct.name} x${modalQty} (${formatRupiah(subtotal)})`,
                noteText ? `Catatan: ${noteText}` : '',
            ]
                .filter(Boolean)
                .join('\n');
            modalDirectWaBtn.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;
        }
    }

    function openMenuModal(productId) {
        const product = ALL_PRODUCTS.find((p) => p.id === productId);
        if (!product || !menuModalBackdrop) return;

        selectedProduct = product;
        modalQty = 1;
        const available = product.inStock !== false;

        if (modalImage) {
            modalImage.src = product.image || 'assets/images/mie-tarempa.jpg';
            modalImage.alt = product.name;
        }
        if (modalOrigin) modalOrigin.textContent = product.origin || 'Paket Hemat Kepri';
        if (modalBadge) {
            if (!available) {
                modalBadge.textContent = 'Stok Habis';
                modalBadge.classList.remove('hidden');
            } else if (product.badge) {
                modalBadge.textContent = product.badge;
                modalBadge.classList.remove('hidden');
            } else {
                modalBadge.classList.add('hidden');
            }
        }
        if (modalCategory) modalCategory.textContent = product.categoryLabel || 'Paket Kombo';
        if (modalTitle) modalTitle.textContent = product.name;
        if (modalPrice) modalPrice.textContent = formatRupiah(product.price);
        if (modalUnit) modalUnit.textContent = product.unit || 'per paket';
        if (modalDesc) modalDesc.textContent = product.desc;

        if (modalIngredients) {
            modalIngredients.textContent = product.ingredients || (product.items ? product.items.join(', ') : '-');
        }
        if (modalSpice) modalSpice.textContent = product.spice || 'Rasa Asli Melayu Kepri';
        if (modalServing) modalServing.textContent = product.serving || 'Disiapkan segar & dikemas rapi';
        if (modalNote) modalNote.value = '';

        updateModalPricing();
        menuModalBackdrop.classList.remove('hidden');
        document.body.classList.add('drawer-open');
    }

    function closeMenuModal() {
        if (!menuModalBackdrop) return;
        menuModalBackdrop.classList.add('hidden');
        if (cartBackdrop?.classList.contains('hidden')) {
            document.body.classList.remove('drawer-open');
        }
    }

    if (closeMenuModalBtn) closeMenuModalBtn.addEventListener('click', closeMenuModal);
    if (menuModalBackdrop) {
        menuModalBackdrop.addEventListener('click', (event) => {
            if (event.target === menuModalBackdrop) closeMenuModal();
        });
    }
    if (modalQtyMinus) {
        modalQtyMinus.addEventListener('click', () => {
            modalQty = Math.max(1, modalQty - 1);
            updateModalPricing();
        });
    }
    if (modalQtyPlus) {
        modalQtyPlus.addEventListener('click', () => {
            modalQty = Math.min(50, modalQty + 1);
            updateModalPricing();
        });
    }
    if (modalNote) modalNote.addEventListener('input', updateModalPricing);
    if (modalAddToCartBtn) {
        modalAddToCartBtn.addEventListener('click', () => {
            if (!selectedProduct || selectedProduct.inStock === false) return;
            addToCart(selectedProduct.id, modalQty, modalNote?.value || '');
            closeMenuModal();
        });
    }

    // Simpan riwayat pesanan ke localStorage agar tampil di Portal Penjual (seller.html)
    function saveOrderToHistory(order) {
        const orders = readJSON(STORAGE_KEYS.orders, []);
        const list = Array.isArray(orders) ? orders : [];
        list.unshift(order);
        writeJSON(STORAGE_KEYS.orders, list);
    }

    function generateOrderId() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        const rand = String(Math.floor(1000 + Math.random() * 9000));
        return `DMK-${y}${m}${d}-${rand}`;
    }

    // Event Listeners Global
    document.addEventListener('click', (event) => {
        const addBtn = event.target.closest('[data-add-id]');
        if (addBtn) {
            event.stopPropagation();
            addToCart(addBtn.getAttribute('data-add-id'));
            return;
        }

        const qtyBtn = event.target.closest('[data-qty-idx]');
        if (qtyBtn) {
            updateQty(Number(qtyBtn.getAttribute('data-qty-idx')), Number(qtyBtn.getAttribute('data-delta')));
            return;
        }

        const cardEl = event.target.closest('[data-open-id]');
        if (cardEl) {
            openMenuModal(cardEl.getAttribute('data-open-id'));
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeCart();
            closeMenuModal();
            return;
        }
        if ((event.key === 'Enter' || event.key === ' ') && document.activeElement?.hasAttribute('data-open-id')) {
            event.preventDefault();
            openMenuModal(document.activeElement.getAttribute('data-open-id'));
        }
    });

    // Filter Kategori
    if (categoryFilters) {
        categoryFilters.addEventListener('click', (event) => {
            const btn = event.target.closest('.filter-btn');
            if (!btn) return;
            activeCategory = btn.getAttribute('data-category') || 'semua';
            categoryFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu();
        });
    }

    // Pencarian Menu
    if (menuSearch) {
        menuSearch.addEventListener('input', (event) => {
            searchQuery = event.target.value;
            renderMenu();
        });
    }

    // Buka / Tutup Drawer Keranjang
    ['openCartNavBtn', 'openCartMobileBtn', 'floatingCartBtn', 'openCartCtaBtn'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', openCart);
    });

    const closeCartBtn = document.getElementById('closeCartBtn');
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);

    if (cartBackdrop) {
        cartBackdrop.addEventListener('click', (event) => {
            if (event.target === cartBackdrop) closeCart();
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
        });
        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            const panel = btn.nextElementSibling;
            const icon = btn.querySelector('.faq-plus');

            btn.setAttribute('aria-expanded', String(!expanded));
            if (panel) panel.classList.toggle('hidden', expanded);
            if (icon) icon.classList.toggle('rotate-45', !expanded);
        });
    });

    // Checkout ke WhatsApp + Simpan Otomatis ke Riwayat Pesanan Seller
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutError = document.getElementById('checkoutError');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const custName = (document.getElementById('custName')?.value || '').trim();
            const custWaRaw = (document.getElementById('custWa')?.value || '').trim();
            const delivery = document.getElementById('deliveryMethod')?.value || '-';
            const address = (document.getElementById('custAddress')?.value || '').trim();
            const { count, total } = getCartTotals();

            if (count === 0) {
                if (checkoutError) {
                    checkoutError.textContent = 'Keranjang masih kosong. Tambahkan menu terlebih dahulu.';
                    checkoutError.classList.remove('hidden');
                }
                return;
            }

            if (custName.length < 2) {
                if (checkoutError) {
                    checkoutError.textContent = 'Mohon isi nama lengkap Anda minimal 2 karakter.';
                    checkoutError.classList.remove('hidden');
                }
                return;
            }

            if (checkoutError) checkoutError.classList.add('hidden');

            const orderId = generateOrderId();
            const orderRecord = {
                id: orderId,
                createdAt: new Date().toISOString(),
                customerName: custName,
                customerWa: normalizeWaNumber(custWaRaw),
                deliveryMethod: delivery,
                addressNote: address || '-',
                items: cart.map((item) => ({
                    id: item.id,
                    name: item.name,
                    category: item.category || 'berat',
                    price: item.price,
                    qty: item.qty,
                    note: item.note || '',
                })),
                total,
                status: 'Baru',
                source: 'Website',
            };
            saveOrderToHistory(orderRecord);

            const itemLines = cart
                .map((item, i) => {
                    const noteSuffix = item.note ? ` [Catatan: ${item.note}]` : '';
                    return `${i + 1}. ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})${noteSuffix}`;
                })
                .join('\n');

            const message = [
                `Halo *${STORE_CONFIG.brandName}*, saya ingin memesan:`,
                `*Kode Pesanan:* ${orderId}`,
                '',
                itemLines,
                '',
                `*Total Estimasi:* ${formatRupiah(total)}`,
                `*Nama:* ${custName}`,
                `*Pengiriman:* ${delivery}`,
                `*Alamat / Catatan:* ${address || '-'}`,
            ].join('\n');

            const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

            // Kosongkan keranjang setelah pesanan tercatat
            cart = [];
            writeJSON(STORAGE_KEYS.cart, cart);
            renderCart();
            checkoutForm.reset();
            closeCart();
            showToast(`Pesanan ${orderId} tersimpan! Membuka WhatsApp...`);

            window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // Sinkron real-time lintas tab saat seller mengubah stok/menu/pengaturan
    window.addEventListener('storage', (event) => {
        if (
            event.key === STORAGE_KEYS.config ||
            event.key === STORAGE_KEYS.menu ||
            event.key === STORAGE_KEYS.bundles
        ) {
            syncFromStorage();
        }
    });

    // Tahun Footer & Inisialisasi
    const yearNow = document.getElementById('yearNow');
    if (yearNow) yearNow.textContent = String(new Date().getFullYear());

    applyStoreConfig();
    updateCategoryCounts();
    renderMenu();
    renderBundles();
    renderCart();
})();
