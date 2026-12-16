// Wawitas Moda Infantil - Logica del Cliente y Comercio Electronico

const WA_PHONE = '51905671852'; // Formato oficial estricto: codigo de pais + numero sin signos ni espacios

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;
}

const App = {
  data: {
    products: [],
    settings: {},
    orders: [],
    distributors: []
  },
  state: {
    activeCategory: 'all',
    activeGender: 'all',
    activeSize: 'all',
    activeAge: 'all',
    maxPrice: 100,
    searchQuery: '',
    sortBy: 'featured',
    featuredTab: 'featured'
  },

  async init() {
    try {
      const storeData = await API.init();
      this.data = storeData;
      this.applySettings();
      this.renderCategoryPills();
      this.renderSizeFilterChips();
      this.renderFeaturedProducts();
      this.renderCatalog();
      Cart.init();
      Wholesale.init();

      if (window.location.hash === '#admin') {
        AdminView.openModal();
      }

      console.log('👶 Wawitas Moda Infantil inicializado correctamente.');
    } catch (err) {
      console.error('Error inicializando tienda:', err);
    }
  },

  applySettings() {
    const s = this.data.settings || {};
    if (s.topBannerText) {
      const el = document.getElementById('topAnnouncementText');
      if (el) el.textContent = s.topBannerText;
    }
    const waUrl = buildWhatsAppUrl('Hola Wawitas Moda Infantil, tengo una consulta sobre las prendas');
    const btn = document.getElementById('headerWhatsappBtn');
    if (btn) btn.href = waUrl;
    const floatBtn = document.getElementById('floatingWhatsappAnchor');
    if (floatBtn) floatBtn.href = waUrl;

    if (s.yapeNumber) {
      const yapeEl = document.getElementById('payModalYapeNum');
      if (yapeEl) yapeEl.textContent = s.yapeNumber;
      const yapeHolder = document.getElementById('payModalYapeHolder');
      if (yapeHolder) yapeHolder.textContent = s.yapeHolder || s.storeName;
    }
    if (s.bcpAccount) {
      const bcpAcc = document.getElementById('payModalBcpAcc');
      if (bcpAcc) bcpAcc.textContent = s.bcpAccount;
      const bcpCci = document.getElementById('payModalBcpCci');
      if (bcpCci) bcpCci.textContent = s.bcpCCI;
    }
    if (s.bbvaAccount) {
      const bbvaAcc = document.getElementById('payModalBbvaAcc');
      if (bbvaAcc) bbvaAcc.textContent = s.bbvaAccount;
      const bbvaCci = document.getElementById('payModalBbvaCci');
      if (bbvaCci) bbvaCci.textContent = s.bbvaCCI;
    }
  },

  navigateHome(e) {
    if (e) e.preventDefault();
    this.resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  toggleMobileMenu() {
    const drawer = document.getElementById('mobileMenuDrawer');
    if (drawer) drawer.classList.toggle('hidden');
    if (window.lucide) lucide.createIcons();
  },

  toggleMobileSearch() {
    const box = document.getElementById('mobileSearchBox');
    if (box) {
      box.classList.toggle('hidden');
      const input = document.getElementById('mobileSearchInput');
      if (!box.classList.contains('hidden') && input) input.focus();
    }
  },

  handleSearch(query) {
    this.state.searchQuery = (query || '').toLowerCase().trim();
    this.renderCatalog();
    if (this.state.searchQuery.length >= 2) {
      const catSec = document.getElementById('catalogo');
      if (catSec && window.scrollY < 300) {
        catSec.scrollIntoView({ behavior: 'smooth' });
      }
    }
  },

  renderCategoryPills() {
    const container = document.getElementById('categoryPillsContainer');
    if (!container) return;

    const categories = [
      { name: 'Todas', val: 'all', icon: 'sparkles', color: 'bg-slate-100 text-slate-800' },
      { name: 'Niñas', val: 'Vestidos y faldas', icon: 'heart', color: 'bg-pink-100 text-pink-700' },
      { name: 'Niños', val: 'Polos y camisetas', icon: 'sun', color: 'bg-sky-100 text-sky-700' },
      { name: 'Conjuntos', val: 'Conjuntos infantiles', icon: 'layers', color: 'bg-amber-100 text-amber-800' },
      { name: 'Casacas', val: 'Casacas y poleras', icon: 'shield', color: 'bg-rose-100 text-rose-700' },
      { name: 'Pantalones', val: 'Pantalones y joggers', icon: 'check-square', color: 'bg-emerald-100 text-emerald-800' },
      { name: 'Jeans', val: 'Jeans infantiles', icon: 'box', color: 'bg-blue-100 text-blue-800' },
      { name: 'Temporada', val: 'Ropa de temporada', icon: 'cloud-sun', color: 'bg-purple-100 text-purple-800' },
      { name: '🔥 Ofertas', val: 'Ofertas', icon: 'flame', color: 'bg-red-100 text-red-700 font-black' }
    ];

    container.innerHTML = categories.map(cat => `
      <button 
        onclick="App.filterCategory('${cat.val}')"
        class="flex-shrink-0 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-xs flex items-center gap-2 border border-slate-200 hover:scale-105 ${
          this.state.activeCategory === cat.val ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-700'
        }"
      >
        <span class="w-6 h-6 rounded-lg ${cat.color} flex items-center justify-center text-[10px]">
          <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i>
        </span>
        ${cat.name}
      </button>
    `).join('');

    if (window.lucide) lucide.createIcons();
  },

  renderSizeFilterChips() {
    const container = document.getElementById('sizeFiltersContainer');
    if (!container) return;

    const sizes = ['all', '0-3M', '3-6M', '6-12M', '2T', '2', '4', '6', '8', '10', '12', '14'];
    container.innerHTML = sizes.map(sz => `
      <button 
        type="button"
        onclick="App.setSizeFilter('${sz}', this)"
        class="size-chip px-2.5 py-1 text-xs font-bold rounded-xl border transition-all ${
          this.state.activeSize === sz 
            ? 'bg-wuits-celeste text-white border-wuits-celeste shadow-xs' 
            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-wuits-celeste'
        }"
      >
        ${sz === 'all' ? 'Todas' : sz}
      </button>
    `).join('');
  },

  filterCategory(catName) {
    this.state.activeCategory = catName;
    const select = document.getElementById('filterCategorySelect');
    if (select) select.value = catName;
    this.renderCategoryPills();
    this.renderCatalog();
    const catSec = document.getElementById('catalogo');
    if (catSec) catSec.scrollIntoView({ behavior: 'smooth' });
  },

  setGenderFilter(gender, btn) {
    this.state.activeGender = gender;
    document.querySelectorAll('.filter-gender-btn').forEach(b => {
      b.classList.remove('bg-wuits-celeste', 'bg-wuits-fucsia', 'text-white');
      b.classList.add('text-slate-600');
    });
    if (btn) {
      btn.classList.add(gender === 'Niña' ? 'bg-wuits-fucsia' : 'bg-wuits-celeste', 'text-white');
      btn.classList.remove('text-slate-600');
    }
    this.renderCatalog();
  },

  setSizeFilter(sz, btn) {
    this.state.activeSize = sz;
    this.renderSizeFilterChips();
    this.renderCatalog();
  },

  handlePriceSlider(val) {
    this.state.maxPrice = parseFloat(val);
    const disp = document.getElementById('priceDisplayValue');
    if (disp) disp.textContent = `S/ ${this.state.maxPrice.toFixed(2)}`;
    this.renderCatalog();
  },

  handleFilterChange() {
    const catSelect = document.getElementById('filterCategorySelect');
    if (catSelect) this.state.activeCategory = catSelect.value;
    
    const ageSelect = document.getElementById('filterAgeSelect');
    if (ageSelect) this.state.activeAge = ageSelect.value;

    this.renderCategoryPills();
    this.renderCatalog();
  },

  handleSortChange(val) {
    this.state.sortBy = val;
    this.renderCatalog();
  },

  resetFilters() {
    this.state.activeCategory = 'all';
    this.state.activeGender = 'all';
    this.state.activeSize = 'all';
    this.state.activeAge = 'all';
    this.state.maxPrice = 100;
    this.state.searchQuery = '';
    this.state.sortBy = 'featured';

    const catSelect = document.getElementById('filterCategorySelect');
    if (catSelect) catSelect.value = 'all';
    const ageSelect = document.getElementById('filterAgeSelect');
    if (ageSelect) ageSelect.value = 'all';
    const priceRange = document.getElementById('filterPriceRange');
    if (priceRange) priceRange.value = 100;
    const priceDisp = document.getElementById('priceDisplayValue');
    if (priceDisp) priceDisp.textContent = 'S/ 100.00';
    const searchHeader = document.getElementById('headerSearchInput');
    if (searchHeader) searchHeader.value = '';
    const searchMobile = document.getElementById('mobileSearchInput');
    if (searchMobile) searchMobile.value = '';

    this.renderCategoryPills();
    this.renderSizeFilterChips();
    this.renderCatalog();
  },

  setFeaturedTab(tab, btn) {
    this.state.featuredTab = tab;
    const parent = btn.parentElement;
    parent.querySelectorAll('button').forEach(b => {
      b.classList.remove('bg-white', 'shadow-xs', 'text-wuits-celeste', 'text-wuits-coral');
      b.classList.add('text-slate-600');
    });
    btn.classList.add('bg-white', 'shadow-xs');
    btn.classList.remove('text-slate-600');
    if (tab === 'sale') {
      btn.classList.add('text-wuits-coral');
    } else {
      btn.classList.add('text-wuits-celeste');
    }
    this.renderFeaturedProducts();
  },

  renderFeaturedProducts() {
    const grid = document.getElementById('featuredProductsGrid');
    if (!grid) return;

    let prods = [...(this.data.products || [])];
    if (this.state.featuredTab === 'featured') {
      prods = prods.filter(p => p.isFeatured);
    } else if (this.state.featuredTab === 'new') {
      prods = prods.filter(p => p.isNew);
    } else if (this.state.featuredTab === 'sale') {
      prods = prods.filter(p => p.isSale || p.promoPrice);
    }

    if (prods.length === 0) prods = this.data.products.slice(0, 4);

    grid.innerHTML = prods.slice(0, 8).map(prod => this.createProductCardHtml(prod)).join('');
    if (window.lucide) lucide.createIcons();
  },

  renderCatalog() {
    const grid = document.getElementById('catalogProductsGrid');
    const countEl = document.getElementById('catalogCount');
    const emptyState = document.getElementById('catalogEmptyState');
    if (!grid) return;

    let list = [...(this.data.products || [])];

    if (this.state.activeCategory !== 'all') {
      if (this.state.activeCategory === 'Ofertas') {
        list = list.filter(p => p.isSale || p.promoPrice);
      } else {
        list = list.filter(p => p.category === this.state.activeCategory);
      }
    }

    if (this.state.activeGender !== 'all') {
      list = list.filter(p => p.gender === this.state.activeGender || p.gender === 'Unisex');
    }

    if (this.state.activeSize !== 'all') {
      list = list.filter(p => p.sizes && p.sizes.includes(this.state.activeSize));
    }

    if (this.state.activeAge !== 'all') {
      list = list.filter(p => p.ageRange === this.state.activeAge);
    }

    list = list.filter(p => {
      const currentPrice = p.promoPrice || p.price;
      return currentPrice <= this.state.maxPrice;
    });

    const inStockToggle = document.getElementById('filterInStock');
    if (inStockToggle && inStockToggle.checked) {
      list = list.filter(p => p.stock > 0);
    }

    if (this.state.searchQuery) {
      const q = this.state.searchQuery;
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    if (this.state.sortBy === 'price-asc') {
      list.sort((a, b) => (a.promoPrice || a.price) - (b.promoPrice || b.price));
    } else if (this.state.sortBy === 'price-desc') {
      list.sort((a, b) => (b.promoPrice || b.price) - (a.promoPrice || a.price));
    } else if (this.state.sortBy === 'newest') {
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (this.state.sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (countEl) countEl.textContent = list.length;

    if (list.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
    } else {
      if (emptyState) emptyState.classList.add('hidden');
      grid.innerHTML = list.map(prod => this.createProductCardHtml(prod)).join('');
    }

    if (window.lucide) lucide.createIcons();
  },

  createProductCardHtml(prod) {
    const hasPromo = prod.promoPrice && prod.promoPrice < prod.price;
    const finalPrice = hasPromo ? prod.promoPrice : prod.price;
    const discountPct = hasPromo ? Math.round(((prod.price - prod.promoPrice) / prod.price) * 100) : 0;
    const defaultSize = prod.sizes && prod.sizes.length ? prod.sizes[0] : 'Única';
    const defaultColor = prod.colors && prod.colors.length ? prod.colors[0].name : 'Estándar';

    // Mensaje pre-codificado para compra directa en WhatsApp
    const waDirectMsg = `Hola Wawitas Moda Infantil, deseo comprar la prenda: *${prod.name}* (SKU: ${prod.sku}) por S/ ${finalPrice.toFixed(2)}. Talla: ${defaultSize}. ¿Tienen disponibilidad?`;
    const waDirectUrl = buildWhatsAppUrl(waDirectMsg);

    return `
      <div class="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-wuits-card shadow-wuits-hover flex flex-col justify-between group relative">
        
        <!-- Badges Superiores -->
        <div class="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
          ${hasPromo ? `
            <span class="badge-pill bg-wuits-coral text-white shadow-xs">
              -${discountPct}%
            </span>
          ` : ''}
          ${prod.badge ? `
            <span class="badge-pill bg-white/95 text-slate-800 border border-slate-200 text-[10px] shadow-xs">
              ${prod.badge}
            </span>
          ` : ''}
        </div>

        <!-- Enlace Directo WhatsApp Card -->
        <a 
          href="${waDirectUrl}" 
          target="_blank" 
          rel="noopener noreferrer"
          class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 hover:bg-emerald-500 hover:text-white text-emerald-600 flex items-center justify-center shadow-xs transition-all"
          title="Consultar por WhatsApp"
          aria-label="Consultar por WhatsApp"
        >
          <i data-lucide="message-circle" class="w-4 h-4 fill-emerald-500 hover:fill-white"></i>
        </a>

        <!-- Imagen del Producto -->
        <div class="relative overflow-hidden cursor-pointer aspect-square bg-slate-50" onclick="ProductDetail.open('${prod.id}')">
          <img 
            src="${prod.image}" 
            alt="${prod.name}" 
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80'"
          >
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center">
            <span class="text-white text-xs font-bold flex items-center gap-1.5">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i> Ver Ficha Detallada
            </span>
          </div>
        </div>

        <!-- Cuerpo de Tarjeta -->
        <div class="p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-[11px] text-slate-400 font-bold mb-1">
              <span class="truncate">${prod.category}</span>
              <span class="text-slate-400 font-mono">SKU: ${prod.sku.replace('WAW-', '')}</span>
            </div>

            <h4 
              onclick="ProductDetail.open('${prod.id}')"
              class="font-bold text-xs sm:text-sm text-slate-900 line-clamp-2 hover:text-wuits-celeste cursor-pointer transition-colors leading-snug"
            >
              ${prod.name}
            </h4>

            <p class="text-[11px] text-slate-500 mt-1 line-clamp-1">
              ✨ ${prod.material.split(',')[0]}
            </p>

            <div class="flex items-center gap-1 mt-2 flex-wrap">
              ${(prod.sizes || []).slice(0, 4).map(sz => `
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600">
                  ${sz}
                </span>
              `).join('')}
              ${prod.sizes && prod.sizes.length > 4 ? `
                <span class="text-[10px] text-slate-400 font-bold">+${prod.sizes.length - 4}</span>
              ` : ''}
            </div>
          </div>

          <!-- Precios y Acciones -->
          <div class="mt-3.5 pt-3 border-t border-slate-100">
            <div class="flex items-baseline gap-2 mb-1">
              <span class="text-base sm:text-xl font-black text-slate-900">
                S/ ${finalPrice.toFixed(2)}
              </span>
              ${hasPromo ? `
                <span class="text-xs text-slate-400 line-through font-bold">
                  S/ ${prod.price.toFixed(2)}
                </span>
              ` : ''}
            </div>

            <div class="text-[11px] text-slate-600 font-semibold mb-3 flex items-center gap-1">
              <i data-lucide="package" class="w-3 h-3 text-amber-600"></i>
              Mayor x6: <strong class="text-amber-800 font-black">S/ ${prod.wholesalePrice.toFixed(2)}</strong>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <button 
                onclick="ProductDetail.quickAddToCart('${prod.id}')"
                class="w-full btn-wuits-primary py-2 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1"
                title="Añadir al carrito"
              >
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                <span class="hidden sm:inline">Carrito</span>
              </button>

              <!-- ETIQUETA <a> DIRECTA DE COMPRA POR WHATSAPP (COMPATIBLE ANDROID & IOS) -->
              <a 
                href="${waDirectUrl}" 
                target="_blank" 
                rel="noopener noreferrer"
                class="w-full btn-wuits-whatsapp py-2 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1 shadow-xs"
                title="Comprar por WhatsApp"
              >
                <i data-lucide="message-circle" class="w-3.5 h-3.5 fill-white"></i>
                <span>Comprar</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    `;
  },

  // Modales
  openSizeGuideModal() {
    const m = document.getElementById('sizeGuideModal');
    if (m) m.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  },
  closeSizeGuideModal() {
    const m = document.getElementById('sizeGuideModal');
    if (m) m.classList.add('hidden');
  },

  openPaymentModal() {
    const m = document.getElementById('paymentModal');
    if (m) m.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  },
  closePaymentModal() {
    const m = document.getElementById('paymentModal');
    if (m) m.classList.add('hidden');
  },

  openCustomerServiceModal() {
    const m = document.getElementById('customerServiceModal');
    if (m) m.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  },
  closeCustomerServiceModal() {
    const m = document.getElementById('customerServiceModal');
    if (m) m.classList.add('hidden');
  },

  openBookModal() {
    const m = document.getElementById('bookModal');
    if (m) m.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  },
  closeBookModal() {
    const m = document.getElementById('bookModal');
    if (m) m.classList.add('hidden');
  },
  handleBookSubmit(e) {
    e.preventDefault();
    alert('Su reclamo o queja ha sido registrado con éxito. Nos comunicaremos dentro del plazo de ley.');
    this.closeBookModal();
  }
};

// =========================================================================
// FICHA DETALLADA DE PRODUCTO
// =========================================================================
const ProductDetail = {
  activeProduct: null,
  selectedSize: null,
  selectedColor: null,
  selectedImage: null,
  quantity: 1,

  open(productId) {
    const prod = (App.data.products || []).find(p => p.id === productId);
    if (!prod) return;

    this.activeProduct = prod;
    this.selectedSize = prod.sizes && prod.sizes.length ? prod.sizes[0] : 'Única';
    this.selectedColor = prod.colors && prod.colors.length ? prod.colors[0].name : 'Estándar';
    this.selectedImage = prod.image;
    this.quantity = 1;

    this.render();
    const modal = document.getElementById('productDetailModal');
    if (modal) modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  },

  close() {
    const modal = document.getElementById('productDetailModal');
    if (modal) modal.classList.add('hidden');
  },

  getWhatsAppBuyUrl() {
    if (!this.activeProduct) return '';
    const prod = this.activeProduct;
    const price = prod.promoPrice || prod.price;
    const total = price * this.quantity;

    const msg = `👋 ¡Hola Wawitas Moda Infantil! Deseo comprar la siguiente prenda directamente:

👗 *Prenda:* ${prod.name}
🔖 *SKU:* ${prod.sku}
📏 *Talla:* ${this.selectedSize}
🎨 *Color:* ${this.selectedColor}
🔢 *Cantidad:* ${this.quantity} unidad(es)
💰 *Precio unitario:* S/ ${price.toFixed(2)}
💵 *TOTAL ESTIMADO:* S/ ${total.toFixed(2)}

¿Tienen disponibilidad para coordinar el pago y despacho? ¡Muchas gracias!`;

    return buildWhatsAppUrl(msg);
  },

  render() {
    const prod = this.activeProduct;
    const content = document.getElementById('productDetailContent');
    if (!content || !prod) return;

    const hasPromo = prod.promoPrice && prod.promoPrice < prod.price;
    const currentPrice = hasPromo ? prod.promoPrice : prod.price;
    const gallery = prod.gallery && prod.gallery.length ? prod.gallery : [prod.image];
    const waUrl = this.getWhatsAppBuyUrl();

    const related = (App.data.products || [])
      .filter(p => p.category === prod.category && p.id !== prod.id)
      .slice(0, 3);

    content.innerHTML = `
      <div class="relative">
        <button onclick="ProductDetail.close()" class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-xs">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          
          <!-- Galería -->
          <div class="md:col-span-6 space-y-3">
            <div class="relative rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 aspect-square">
              <img 
                id="modalMainImage" 
                src="${this.selectedImage}" 
                alt="${prod.name}" 
                class="w-full h-full object-cover transition-all duration-300"
              >
              ${hasPromo ? `
                <span class="absolute top-3 left-3 bg-wuits-coral text-white text-xs font-black px-2.5 py-1 rounded-full shadow-md">
                  OFERTA
                </span>
              ` : ''}
            </div>

            <div class="flex items-center gap-2 overflow-x-auto pb-1">
              ${gallery.map(img => `
                <button 
                  onclick="ProductDetail.changeImage('${img}')"
                  class="w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    this.selectedImage === img ? 'border-wuits-celeste scale-105 shadow-xs' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }"
                >
                  <img src="${img}" alt="Miniatura" class="w-full h-full object-cover">
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Opciones y Botones -->
          <div class="md:col-span-6 flex flex-col justify-between space-y-4">
            
            <div>
              <div class="flex items-center justify-between text-xs text-slate-400 font-bold mb-1">
                <span>${prod.category} • ${prod.gender}</span>
                <span class="font-mono text-slate-400">SKU: ${prod.sku}</span>
              </div>

              <h2 class="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                ${prod.name}
              </h2>

              <div class="flex items-baseline gap-3 my-2">
                <span class="text-2xl sm:text-3xl font-black text-wuits-celeste">
                  S/ ${currentPrice.toFixed(2)}
                </span>
                ${hasPromo ? `
                  <span class="text-sm text-slate-400 line-through font-bold">
                    S/ ${prod.price.toFixed(2)}
                  </span>
                  <span class="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-bold">
                    Ahorras S/ ${(prod.price - prod.promoPrice).toFixed(2)}
                  </span>
                ` : ''}
              </div>

              <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs mb-3">
                <div class="flex items-center gap-1.5 text-amber-800 font-bold">
                  <i data-lucide="package" class="w-4 h-4 text-amber-600"></i>
                  <span>Precio por Mayor (x6 unid):</span>
                </div>
                <strong class="text-amber-900 font-black text-sm">S/ ${prod.wholesalePrice.toFixed(2)}</strong>
              </div>

              <p class="text-xs text-slate-600 leading-relaxed font-medium">
                ${prod.description}
              </p>

              <!-- Selector de Color -->
              <div class="mt-4">
                <label class="block text-xs font-black text-slate-700 uppercase mb-1.5">
                  Color: <span class="text-wuits-celeste font-bold">${this.selectedColor}</span>
                </label>
                <div class="flex items-center gap-2">
                  ${(prod.colors || []).map(col => `
                    <button 
                      onclick="ProductDetail.selectColor('${col.name}')"
                      class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                        this.selectedColor === col.name 
                          ? 'border-wuits-celeste bg-sky-50 text-sky-800 shadow-xs' 
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }"
                    >
                      <span class="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" style="background-color: ${col.hex}"></span>
                      ${col.name}
                    </button>
                  `).join('')}
                </div>
              </div>

              <!-- Selector de Talla -->
              <div class="mt-3">
                <div class="flex items-center justify-between mb-1.5">
                  <label class="block text-xs font-black text-slate-700 uppercase">
                    Talla Seleccionada: <span class="text-wuits-celeste font-bold">${this.selectedSize}</span>
                  </label>
                  <button onclick="App.openSizeGuideModal()" class="text-xs font-bold text-wuits-coral hover:underline flex items-center gap-1">
                    <i data-lucide="ruler" class="w-3.5 h-3.5"></i> Tabla de Medidas
                  </button>
                </div>
                <div class="flex flex-wrap gap-2">
                  ${(prod.sizes || []).map(sz => `
                    <button 
                      onclick="ProductDetail.selectSize('${sz}')"
                      class="w-10 h-10 rounded-xl font-bold text-xs border transition-all flex items-center justify-center ${
                        this.selectedSize === sz 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm' 
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-wuits-celeste'
                      }"
                    >
                      ${sz}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-100 text-xs space-y-1 text-slate-600 font-medium">
                <p><strong>Material:</strong> ${prod.material}</p>
                <p><strong>Cuidado:</strong> ${prod.care}</p>
                <p class="flex items-center gap-1 text-emerald-600 font-bold">
                  <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Stock disponible: ${prod.stock} unidades en almacén
                </p>
              </div>

            </div>

            <!-- Controles de Compra -->
            <div class="pt-3 border-t border-slate-100 space-y-3">
              <div class="flex items-center gap-3">
                <div class="flex items-center border border-slate-200 rounded-2xl bg-slate-50 p-1">
                  <button onclick="ProductDetail.setQuantity(-1)" class="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shadow-xs">-</button>
                  <span class="w-10 text-center font-black text-sm text-slate-900" id="modalQtyDisplay">${this.quantity}</span>
                  <button onclick="ProductDetail.setQuantity(1)" class="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shadow-xs">+</button>
                </div>

                <button 
                  onclick="ProductDetail.addToCart()"
                  class="flex-1 btn-wuits-primary py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                  AGREGAR AL CARRITO
                </button>
              </div>

              <!-- BOTÓN DE COMPRA WHATSAPP DIRECTO (ETIQUETA <a> OFICIAL SIN BLOQUEO) -->
              <a 
                id="modalBuyWhatsappLink"
                href="${waUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full btn-wuits-whatsapp py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <i data-lucide="message-circle" class="w-4 h-4 fill-white"></i>
                COMPRAR ESTA PRENDA POR WHATSAPP
              </a>
            </div>

          </div>

        </div>

        <!-- Relacionados -->
        ${related.length > 0 ? `
          <div class="bg-slate-50 p-6 border-t border-slate-100">
            <h4 class="text-xs font-black text-slate-600 uppercase tracking-wider mb-3">Prendas Relacionadas que te pueden gustar</h4>
            <div class="grid grid-cols-3 gap-3">
              ${related.map(rel => `
                <div onclick="ProductDetail.open('${rel.id}')" class="bg-white p-2.5 rounded-2xl border border-slate-200 hover:border-wuits-celeste cursor-pointer transition-all flex items-center gap-3">
                  <img src="${rel.image}" alt="${rel.name}" class="w-12 h-12 rounded-xl object-cover">
                  <div class="truncate">
                    <p class="text-xs font-bold text-slate-900 truncate">${rel.name}</p>
                    <p class="text-xs font-black text-wuits-celeste">S/ ${(rel.promoPrice || rel.price).toFixed(2)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

      </div>
    `;

    if (window.lucide) lucide.createIcons();
  },

  changeImage(img) {
    this.selectedImage = img;
    const main = document.getElementById('modalMainImage');
    if (main) main.src = img;
  },

  selectSize(size) {
    this.selectedSize = size;
    this.updateModalLink();
    this.render();
  },

  selectColor(colorName) {
    this.selectedColor = colorName;
    this.updateModalLink();
    this.render();
  },

  setQuantity(delta) {
    this.quantity = Math.max(1, this.quantity + delta);
    const disp = document.getElementById('modalQtyDisplay');
    if (disp) disp.textContent = this.quantity;
    this.updateModalLink();
  },

  updateModalLink() {
    const link = document.getElementById('modalBuyWhatsappLink');
    if (link) link.href = this.getWhatsAppBuyUrl();
  },

  addToCart() {
    if (!this.activeProduct) return;
    Cart.add(this.activeProduct, this.selectedSize, this.selectedColor, this.quantity);
    this.close();
    Cart.open();
  },

  quickAddToCart(productId) {
    const prod = (App.data.products || []).find(p => p.id === productId);
    if (!prod) return;
    const size = prod.sizes && prod.sizes.length ? prod.sizes[0] : 'Única';
    const color = prod.colors && prod.colors.length ? prod.colors[0].name : 'Estándar';
    Cart.add(prod, size, color, 1);
    Cart.open();
  }
};

// =========================================================================
// CARRITO DE COMPRAS & CHECKOUT WHATSAPP
// =========================================================================
const Cart = {
  items: [],
  coupon: null,
  shippingCost: 10,

  init() {
    const saved = localStorage.getItem('wawitas_cart') || localStorage.getItem('wuits_cart');
    if (saved) {
      try {
        this.items = JSON.parse(saved);
      } catch (e) {
        this.items = [];
      }
    }
    this.render();
  },

  save() {
    localStorage.setItem('wawitas_cart', JSON.stringify(this.items));
    this.render();
  },

  open() {
    const drawer = document.getElementById('cartDrawerBackdrop');
    if (drawer) drawer.classList.remove('hidden');
    this.render();
    if (window.lucide) lucide.createIcons();
  },

  close() {
    const drawer = document.getElementById('cartDrawerBackdrop');
    if (drawer) drawer.classList.add('hidden');
  },

  add(product, size, color, quantity = 1) {
    const existingIndex = this.items.findIndex(item => 
      item.productId === product.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.promoPrice || product.price,
        size: size,
        color: color,
        quantity: quantity,
        availableSizes: product.sizes || []
      });
    }
    this.save();
  },

  remove(index) {
    this.items.splice(index, 1);
    this.save();
  },

  updateQuantity(index, delta) {
    if (!this.items[index]) return;
    this.items[index].quantity += delta;
    if (this.items[index].quantity <= 0) {
      this.items.splice(index, 1);
    }
    this.save();
  },

  updateSize(index, newSize) {
    if (!this.items[index]) return;
    this.items[index].size = newSize;
    this.save();
  },

  applyCoupon() {
    const input = document.getElementById('couponCodeInput');
    const code = (input ? input.value : '').trim().toUpperCase();
    if (code === 'WAWITAS10' || code === 'WUITS10' || code === 'PRIMAVERA10') {
      this.coupon = { code, discountPct: 10 };
      alert('¡Felicidades! Cupón aplicado con 10% de descuento.');
      this.render();
    } else {
      alert('Cupón no válido. Prueba usando WAWITAS10 para 10% de descuento.');
    }
  },

  removeCoupon() {
    this.coupon = null;
    this.render();
  },

  handleCityChange(val) {
    if (val.includes('Lima')) {
      this.shippingCost = (App.data.settings && App.data.settings.shippingCostLima) || 10;
    } else if (val.includes('Provincias')) {
      this.shippingCost = (App.data.settings && App.data.settings.shippingCostProvincia) || 18;
    } else {
      this.shippingCost = 0;
    }
    this.render();
  },

  render() {
    const totalCount = this.items.reduce((sum, item) => sum + item.quantity, 0);
    const badgeDesktop = document.getElementById('cartCountBadge');
    if (badgeDesktop) badgeDesktop.textContent = totalCount;
    const badgeMobile = document.getElementById('mobileCartCountBadge');
    if (badgeMobile) badgeMobile.textContent = totalCount;

    const subtitle = document.getElementById('cartItemCountSubtitle');
    if (subtitle) subtitle.textContent = `${totalCount} prenda(s) en tu carrito`;

    const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const threshold = (App.data.settings && App.data.settings.freeShippingThreshold) || 120;
    
    const barText = document.getElementById('shippingBarText');
    const barPct = document.getElementById('shippingBarPercent');
    const barFill = document.getElementById('shippingBarFill');
    if (barText && barFill && barPct) {
      if (subtotal >= threshold) {
        barText.innerHTML = '🎉 ¡Felicidades! Tienes <strong>ENVÍO GRATIS</strong> a Lima';
        barPct.textContent = '100%';
        barFill.style.width = '100%';
        barFill.classList.remove('bg-wuits-celeste');
        barFill.classList.add('bg-emerald-500');
        this.shippingCost = 0;
      } else {
        const remaining = threshold - subtotal;
        const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
        barText.innerHTML = `Agrega <strong>S/ ${remaining.toFixed(2)}</strong> para ENVÍO GRATIS`;
        barPct.textContent = `${pct}%`;
        barFill.style.width = `${pct}%`;
        barFill.classList.add('bg-wuits-celeste');
        barFill.classList.remove('bg-emerald-500');
        if (this.shippingCost === 0) this.shippingCost = 10;
      }
    }

    let discountAmount = 0;
    if (this.coupon) {
      discountAmount = (subtotal * this.coupon.discountPct) / 100;
      const couponBadge = document.getElementById('couponAppliedBadge');
      if (couponBadge) couponBadge.classList.remove('hidden');
      const discountRow = document.getElementById('cartDiscountRow');
      if (discountRow) discountRow.classList.remove('hidden');
      const discountText = document.getElementById('cartDiscountText');
      if (discountText) discountText.textContent = `- S/ ${discountAmount.toFixed(2)}`;
    } else {
      const couponBadge = document.getElementById('couponAppliedBadge');
      if (couponBadge) couponBadge.classList.add('hidden');
      const discountRow = document.getElementById('cartDiscountRow');
      if (discountRow) discountRow.classList.add('hidden');
    }

    const finalTotal = Math.max(0, subtotal - discountAmount + (subtotal > 0 ? this.shippingCost : 0));

    const subtotalEl = document.getElementById('cartSubtotalText');
    if (subtotalEl) subtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;

    const shippingEl = document.getElementById('cartShippingText');
    if (shippingEl) shippingEl.textContent = this.shippingCost === 0 ? '¡GRATIS!' : `S/ ${this.shippingCost.toFixed(2)}`;

    const totalEl = document.getElementById('cartTotalText');
    if (totalEl) totalEl.textContent = `S/ ${finalTotal.toFixed(2)}`;

    const list = document.getElementById('cartItemsList');
    if (!list) return;

    if (this.items.length === 0) {
      list.innerHTML = `
        <div class="text-center py-12 space-y-3">
          <div class="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <i data-lucide="shopping-bag" class="w-8 h-8"></i>
          </div>
          <p class="font-bold text-slate-700 text-sm">Tu carrito está vacío</p>
          <p class="text-xs text-slate-400 max-w-xs mx-auto">Descubre nuestra colección de temporada en 100% algodón peruano.</p>
          <button onclick="Cart.close(); App.filterCategory('all')" class="btn-wuits-primary px-6 py-2.5 rounded-full text-xs font-bold">
            Ver Prendas
          </button>
        </div>
      `;
    } else {
      list.innerHTML = this.items.map((item, index) => `
        <div class="flex items-center gap-3 p-3 bg-white rounded-2xl border border-slate-100 shadow-xs">
          <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover flex-shrink-0">
          
          <div class="flex-1 min-w-0">
            <h4 class="font-bold text-xs text-slate-900 truncate">${item.name}</h4>
            <div class="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
              <span>Color: <strong>${item.color}</strong></span>
              <span>•</span>
              <div class="flex items-center gap-1">
                <span>Talla:</span>
                <select 
                  onchange="Cart.updateSize(${index}, this.value)"
                  class="bg-slate-100 text-[10px] font-bold rounded px-1 py-0.5 border-none outline-none"
                >
                  ${(item.availableSizes && item.availableSizes.length ? item.availableSizes : [item.size]).map(sz => `
                    <option value="${sz}" ${sz === item.size ? 'selected' : ''}>${sz}</option>
                  `).join('')}
                </select>
              </div>
            </div>

            <div class="flex items-center justify-between mt-2">
              <span class="font-black text-xs text-wuits-celeste">
                S/ ${(item.price * item.quantity).toFixed(2)}
              </span>

              <div class="flex items-center gap-1 bg-slate-100 rounded-lg p-0.5">
                <button onclick="Cart.updateQuantity(${index}, -1)" class="w-5 h-5 rounded bg-white text-slate-700 text-xs font-bold flex items-center justify-center shadow-xs">-</button>
                <span class="w-5 text-center text-xs font-bold">${item.quantity}</span>
                <button onclick="Cart.updateQuantity(${index}, 1)" class="w-5 h-5 rounded bg-white text-slate-700 text-xs font-bold flex items-center justify-center shadow-xs">+</button>
              </div>
            </div>
          </div>

          <button onclick="Cart.remove(${index})" class="text-slate-300 hover:text-red-500 p-1" title="Eliminar">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `).join('');
    }

    if (window.lucide) lucide.createIcons();
  },

  openCheckoutModal() {
    if (this.items.length === 0) {
      alert('Tu carrito está vacío. Agrega al menos un producto para continuar.');
      return;
    }
    const modal = document.getElementById('checkoutModal');
    if (modal) modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  },

  closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) modal.classList.add('hidden');
  },

  async processWhatsAppCheckout(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    const customerName = formData.get('customerName');
    const phone = formData.get('phone');
    const city = formData.get('city');
    const address = formData.get('address');
    const paymentMethod = formData.get('paymentMethod');
    const notes = formData.get('notes') || 'Sin observaciones';

    const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = this.coupon ? (subtotal * this.coupon.discountPct) / 100 : 0;
    const finalTotal = subtotal - discount + this.shippingCost;

    const orderPayload = {
      customerName,
      phone,
      city,
      address,
      paymentMethod,
      subtotal,
      shipping: this.shippingCost,
      total: finalTotal,
      notes,
      items: this.items.map(it => ({
        name: it.name,
        size: it.size,
        color: it.color,
        quantity: it.quantity,
        price: it.price
      }))
    };

    try {
      await API.createOrder(orderPayload);
    } catch (err) {
      console.error('Error guardando pedido:', err);
    }

    let itemsText = '';
    this.items.forEach((it, idx) => {
      itemsText += `${idx + 1}. *${it.name}*\n   - Talla: ${it.size} | Color: ${it.color}\n   - Cant: ${it.quantity} x S/ ${it.price.toFixed(2)} = S/ ${(it.price * it.quantity).toFixed(2)}\n`;
    });

    const waMessage = `👋 ¡Hola Wawitas Moda Infantil! Deseo finalizar el siguiente pedido web:

🛍️ *DETALLE DE MI PEDIDO:*
${itemsText}
💰 *Subtotal prendas:* S/ ${subtotal.toFixed(2)}
${discount > 0 ? `🎟️ *Descuento cupón:* - S/ ${discount.toFixed(2)}\n` : ''}🚚 *Envío estimado (${city}):* ${this.shippingCost === 0 ? 'GRATIS' : `S/ ${this.shippingCost.toFixed(2)}`}
💵 *TOTAL A PAGAR:* S/ ${finalTotal.toFixed(2)}

📍 *DATOS DE ENTREGA:*
- *Cliente:* ${customerName}
- *Teléfono:* ${phone}
- *Destino:* ${city}
- *Dirección:* ${address}
- *Método de Pago:* ${paymentMethod}
- *Notas:* ${notes}

¿Me confirman la disponibilidad para transferir y realizar el despacho? ¡Muchas gracias!`;

    const waUrl = buildWhatsAppUrl(waMessage);

    this.items = [];
    this.save();
    this.closeCheckoutModal();
    this.close();

    // Redirección directa garantizada en Android, iOS y computadoras
    window.location.href = waUrl;
  }
};

// =========================================================================
// VENTAS POR MAYOR
// =========================================================================
const Wholesale = {
  init() {
    this.updateCalc();
  },

  updateCalc() {
    const list = document.getElementById('wholesaleCalcList');
    if (!list) return;

    const rows = list.querySelectorAll('.grid');
    const prices = [26.00, 24.00, 20.00];
    const retailPrices = [38.00, 35.00, 35.00];

    let totalWholesale = 0;
    let totalRetail = 0;
    let totalItems = 0;

    rows.forEach((row, i) => {
      const input = row.querySelector('input');
      const totalCell = row.querySelector('.calc-row-total');
      const qty = parseInt(input.value, 10) || 0;
      const rowPrice = prices[i] || 25.00;
      const rowRetail = retailPrices[i] || 38.00;
      const rowSubtotal = qty * rowPrice;

      if (totalCell) totalCell.textContent = `S/ ${rowSubtotal.toFixed(2)}`;
      totalWholesale += rowSubtotal;
      totalRetail += (qty * rowRetail);
      totalItems += qty;
    });

    const totalEl = document.getElementById('wholesaleCalcTotal');
    if (totalEl) totalEl.textContent = `S/ ${totalWholesale.toFixed(2)}`;

    const savingEl = document.getElementById('wholesaleSaving');
    if (savingEl) {
      const saving = Math.max(0, totalRetail - totalWholesale);
      savingEl.textContent = `¡Ahorras S/ ${saving.toFixed(2)} comprando en lote (${totalItems} prendas)!`;
    }

    const quoteLink = document.getElementById('wholesaleQuoteWhatsappLink');
    if (quoteLink) {
      this.prepareQuoteLink(quoteLink);
    }
  },

  prepareQuoteLink(linkElement) {
    const list = document.getElementById('wholesaleCalcList');
    if (!list) return;

    const rows = list.querySelectorAll('.grid');
    let quoteDetails = '';

    rows.forEach(row => {
      const name = row.children[0].textContent.trim();
      const qty = row.querySelector('input').value;
      const subtotal = row.querySelector('.calc-row-total').textContent;
      if (parseInt(qty, 10) > 0) {
        quoteDetails += `• ${name}: ${qty} unidades -> ${subtotal}\n`;
      }
    });

    const total = document.getElementById('wholesaleCalcTotal') ? document.getElementById('wholesaleCalcTotal').textContent : 'S/ 0.00';

    const msg = `👋 ¡Hola Wawitas Moda Infantil! Deseo solicitar una cotización formal al por mayor:

📦 *LOTE SELECCIONADO EN CALCULADORA:*
${quoteDetails}
💰 *TOTAL ESTIMADO MAYORISTA:* ${total}

Por favor, indiquen disponibilidad de colores, tiempos de despacho a mi ciudad y si tienen catálogo completo en PDF para distribuidores. ¡Gracias!`;

    linkElement.href = buildWhatsAppUrl(msg);
  },

  async handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const payload = {
      businessName: formData.get('businessName'),
      phone: formData.get('phone'),
      city: formData.get('city'),
      businessType: formData.get('businessType'),
      message: formData.get('message')
    };

    try {
      await API.submitDistributor(payload);
      alert('¡Gracias! Hemos recibido tu solicitud para venta por mayor. Un asesor de Wawitas te contactará por WhatsApp en breve con el catálogo completo y precios especiales.');
      form.reset();
    } catch (err) {
      alert('Error al enviar solicitud. Por favor intenta por WhatsApp directo.');
    }
  }
};

window.App = App;
window.ProductDetail = ProductDetail;
window.Cart = Cart;
window.Wholesale = Wholesale;

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
