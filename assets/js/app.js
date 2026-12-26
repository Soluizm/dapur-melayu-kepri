(() => {
    'use strict';

    // Konfigurasi Kontak Toko (Ganti nomor WA di sini dengan nomor aktif format 628...)
    const STORE_CONFIG = {
        brandName: 'Dapur Melayu Kepri',
        whatsappNumber: '628XXXXXXXXXX',
        defaultWaText: 'Halo Dapur Melayu Kepri, saya mau tanya menu dan stok hari ini.',
    };

    // Data Menu Makanan Khas Kepulauan Riau (Berdasarkan riset & 02_CFO_KEUANGAN/harga.md)
    const MENU_ITEMS = [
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
        },
    ];

    // Data Paket Hemat & Oleh-Oleh
    const BUNDLES = [
        {
            id: 'paket-cicip',
            name: 'Paket Cicip Melayu',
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
        },
        {
            id: 'paket-oleholeh',
            name: 'Paket Oleh-Oleh Kepri',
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
        },
        {
            id: 'paket-keluarga',
            name: 'Paket Makan Keluarga',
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
        },
    ];

    // Gabungkan semua item yang bisa dibeli untuk lookup keranjang
    const ALL_PRODUCTS = [...MENU_ITEMS, ...BUNDLES];

    // State Aplikasi
    let activeCategory = 'semua';
    let searchQuery = '';
    let cart = loadCart();

    // Elemen DOM
    const menuGrid = document.getElementById('menuGrid');
    const menuEmpty = document.getElementById('menuEmpty');
    const bundleGrid = document.getElementById('bundleGrid');
    const menuSearch = document.getElementById('menuSearch');
    const categoryFilters = document.getElementById('categoryFilters');

    const cartBackdrop = document.getElementById('cartDrawerBackdrop');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const drawerTotal = document.getElementById('drawerTotal');
    const navCartCount = document.getElementById('navCartCount');
    const mobileCartCount = document.getElementById('mobileCartCount');
    const floatingCartBar = document.getElementById('floatingCartBar');
    const floatingCartCount = document.getElementById('floatingCartCount');
    const floatingCartTotal = document.getElementById('floatingCartTotal');
    const toastEl = document.getElementById('toast');

    const formatRupiah = (angka) => 'Rp' + Math.round(angka).toLocaleString('id-ID');

    function loadCart() {
        try {
            const raw = localStorage.getItem('dmk_cart_v1');
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem('dmk_cart_v1', JSON.stringify(cart));
        } catch {
            // Abaikan jika penyimpanan diblokir browser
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
        }, 2200);
    }

    // Render Menu Grid
    function renderMenu() {
        if (!menuGrid || !menuEmpty) return;

        const filtered = MENU_ITEMS.filter((item) => {
            const matchCategory = activeCategory === 'semua' || item.category === activeCategory;
            const q = searchQuery.trim().toLowerCase();
            const matchQuery =
                q === '' ||
                item.name.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q) ||
                item.origin.toLowerCase().includes(q);
            return matchCategory && matchQuery;
        });

        if (filtered.length === 0) {
            menuGrid.innerHTML = '';
            menuEmpty.classList.remove('hidden');
            return;
        }

        menuEmpty.classList.add('hidden');
        menuGrid.innerHTML = filtered
            .map(
                (item) => `
                <article data-open-id="${item.id}" role="button" tabindex="0" aria-label="Lihat detail ${item.name}" class="cursor-pointer bg-cream rounded-2xl border border-navy/10 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-navy/25 transition-all group">
                    <div>
                        <div class="relative aspect-[4/3] bg-cream-dark overflow-hidden">
                            <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                            <div class="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                                <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-navy shadow-sm">${item.origin}</span>
                                ${
                                    item.badge
                                        ? `<span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-accent text-white shadow-sm">${item.badge}</span>`
                                        : ''
                                }
                            </div>
                            <span class="absolute bottom-2.5 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-navy/85 text-white opacity-0 group-hover:opacity-100 transition-opacity">Lihat Detail</span>
                        </div>
                        <div class="p-5 pb-3">
                            <h3 class="font-heading font-bold text-navy group-hover:text-accent transition-colors text-lg leading-snug mb-1.5">${item.name}</h3>
                            <p class="text-sm text-slate-600 leading-relaxed">${item.desc}</p>
                        </div>
                    </div>
                    <div class="px-5 pb-5 pt-3 border-t border-navy/10 flex items-center justify-between gap-3">
                        <div>
                            <span class="block font-heading font-extrabold text-navy text-lg leading-tight">${formatRupiah(item.price)}</span>
                            <span class="text-xs text-slate-500">${item.unit}</span>
                        </div>
                        <button type="button" data-add-id="${item.id}" class="bg-accent hover:bg-accent-hover text-white font-heading font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition shadow-sm">
                            + Tambah
                        </button>
                    </div>
                </article>
            `
            )
            .join('');
    }

    // Render Paket Hemat
    function renderBundles() {
        if (!bundleGrid) return;
        bundleGrid.innerHTML = BUNDLES.map(
            (pkg) => `
            <article data-open-id="${pkg.id}" role="button" tabindex="0" aria-label="Lihat detail ${pkg.name}" class="cursor-pointer rounded-3xl overflow-hidden flex flex-col justify-between bg-white hover:shadow-xl transition-all group ${
                pkg.featured ? 'border-2 border-accent shadow-xl relative' : 'border border-navy/10 shadow-sm'
            }">
                <div>
                    <div class="relative aspect-[16/10] bg-cream overflow-hidden">
                        <img src="${pkg.image}" alt="${pkg.name}" loading="lazy" class="w-full h-full object-cover">
                        <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                            <span class="text-xs font-heading font-bold px-3 py-1 rounded-full shadow-sm ${
                                pkg.featured ? 'bg-accent text-white' : 'bg-white/95 text-navy'
                            }">${pkg.badge}</span>
                            <span class="text-xs font-semibold text-slate-700 bg-white/95 px-2.5 py-1 rounded-full line-through shadow-sm">${formatRupiah(pkg.normalPrice)}</span>
                        </div>
                    </div>
                    <div class="p-6 pb-2">
                        <h3 class="font-heading font-extrabold text-navy text-xl mb-1.5">${pkg.name}</h3>
                        <p class="text-sm text-slate-600 mb-4">${pkg.desc}</p>
                        <div class="font-heading font-extrabold text-3xl text-navy mb-5">${formatRupiah(pkg.price)}</div>
                        <ul class="space-y-2.5 text-sm text-ink mb-6">
                            ${pkg.items
                                .map(
                                    (line) =>
                                        `<li class="flex items-start gap-2"><span class="text-accent font-bold">✓</span><span>${line}</span></li>`
                                )
                                .join('')}
                        </ul>
                    </div>
                </div>
                <div class="px-6 pb-6">
                    <button type="button" data-add-id="${pkg.id}" class="w-full py-3 px-4 rounded-xl font-heading font-bold text-sm transition ${
                        pkg.featured
                            ? 'bg-accent hover:bg-accent-hover text-white shadow-sm'
                            : 'bg-cream hover:bg-navy hover:text-white text-navy border border-navy/20'
                    }">
                        + Pilih ${pkg.name}
                    </button>
                </div>
            </article>
        `
        ).join('');
    }

    // Operasi Keranjang
    function addToCart(productId, qtyToAdd = 1, note = '') {
        const product = ALL_PRODUCTS.find((p) => p.id === productId);
        if (!product) return;

        const cleanNote = note.trim();
        const existing = cart.find((item) => item.id === productId && (item.note || '') === cleanNote);
        if (existing) {
            existing.qty += qtyToAdd;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                qty: qtyToAdd,
                note: cleanNote,
            });
        }
        saveCart();
        renderCart();
        showToast(`${qtyToAdd}× "${product.name}" ditambahkan ke keranjang`);
    }

    function updateQty(index, delta) {
        if (index < 0 || index >= cart.length) return;
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        saveCart();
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
                        <p class="font-heading font-bold text-navy text-sm truncate">${item.name}</p>
                        ${item.note ? `<p class="text-[11px] text-accent truncate">Catatan: ${item.note}</p>` : ''}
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
        document.body.classList.remove('drawer-open');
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
        if (modalQtyValue) modalQtyValue.textContent = String(modalQty);
        if (modalSubtotal) modalSubtotal.textContent = formatRupiah(subtotal);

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

        if (modalImage) {
            modalImage.src = product.image;
            modalImage.alt = product.name;
        }
        if (modalOrigin) modalOrigin.textContent = product.origin || 'Paket Hemat Kepri';
        if (modalBadge) {
            if (product.badge) {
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
            if (!selectedProduct) return;
            addToCart(selectedProduct.id, modalQty, modalNote?.value || '');
            closeMenuModal();
        });
    }

    // Event Listeners Global (Delegasi tombol + Tambah, +/- Keranjang, dan klik kartu menu)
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

    // Aksesibilitas keyboard (Enter/Space pada kartu menu)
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

    // Checkout ke WhatsApp
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutError = document.getElementById('checkoutError');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const custName = (document.getElementById('custName')?.value || '').trim();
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

            const itemLines = cart
                .map((item, i) => {
                    const noteSuffix = item.note ? ` [Catatan: ${item.note}]` : '';
                    return `${i + 1}. ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})${noteSuffix}`;
                })
                .join('\n');

            const message = [
                `Halo *${STORE_CONFIG.brandName}*, saya ingin memesan:`,
                '',
                itemLines,
                '',
                `*Total Estimasi:* ${formatRupiah(total)}`,
                `*Nama:* ${custName}`,
                `*Pengiriman:* ${delivery}`,
                `*Alamat / Catatan:* ${address || '-'}`,
            ].join('\n');

            const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
            window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // Link WhatsApp langsung & Tahun Footer
    const directWaBtn = document.getElementById('directWaBtn');
    if (directWaBtn) {
        directWaBtn.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(STORE_CONFIG.defaultWaText)}`;
    }
    const yearNow = document.getElementById('yearNow');
    if (yearNow) yearNow.textContent = String(new Date().getFullYear());

    // Inisialisasi tampilan
    renderMenu();
    renderBundles();
    renderCart();
})();
