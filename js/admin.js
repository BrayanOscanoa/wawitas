// Wawitas Moda Infantil - Controlador del Panel Administrativo

const AdminView = {
  currentTab: 'dashboard',
  editingProductId: null,

  // Autenticación y Seguridad del Panel
  getStoredPassword() {
    return (window.App && window.App.data && window.App.data.settings && window.App.data.settings.adminPassword) || 
           localStorage.getItem('wawitas_custom_admin_pwd') || 
           'wawitas2026';
  },

  isAuthenticated() {
    return sessionStorage.getItem('wawitas_admin_auth') === 'true' || 
           localStorage.getItem('wawitas_admin_remember') === 'true';
  },

  login(password, remember = false) {
    const expected = this.getStoredPassword();
    if (password && password.trim() === expected.trim()) {
      sessionStorage.setItem('wawitas_admin_auth', 'true');
      if (remember) {
        localStorage.setItem('wawitas_admin_remember', 'true');
      } else {
        localStorage.removeItem('wawitas_admin_remember');
      }
      return true;
    }
    return false;
  },

  logout() {
    sessionStorage.removeItem('wawitas_admin_auth');
    localStorage.removeItem('wawitas_admin_remember');
    this.closeModal();
    if (window.location.hash === '#admin') {
      history.replaceState(null, null, window.location.pathname + window.location.search);
    }
  },

  openModal() {
    const modal = document.getElementById('adminModal');
    if (!modal) return;
    modal.classList.remove('hidden');

    const loginView = document.getElementById('adminLoginView');
    const dashboardView = document.getElementById('adminDashboardView');

    if (this.isAuthenticated()) {
      if (loginView) loginView.classList.add('hidden');
      if (dashboardView) dashboardView.classList.remove('hidden');
      this.renderCurrentTab();
    } else {
      if (dashboardView) dashboardView.classList.add('hidden');
      if (loginView) loginView.classList.remove('hidden');
      const err = document.getElementById('adminLoginError');
      if (err) err.classList.add('hidden');
      const pwd = document.getElementById('adminLoginPassword');
      if (pwd) {
        pwd.value = '';
        setTimeout(() => pwd.focus(), 100);
      }
    }
    if (window.lucide) lucide.createIcons();
  },

  closeModal() {
    const modal = document.getElementById('adminModal');
    if (modal) modal.classList.add('hidden');
    if (window.location.hash === '#admin') {
      history.replaceState(null, null, window.location.pathname + window.location.search);
    }
  },

  handleLoginSubmit(e) {
    e.preventDefault();
    const pwdInput = document.getElementById('adminLoginPassword');
    const rememberCheckbox = document.getElementById('adminRememberSession');
    const errorEl = document.getElementById('adminLoginError');

    const password = pwdInput ? pwdInput.value : '';
    const remember = rememberCheckbox ? rememberCheckbox.checked : false;

    if (this.login(password, remember)) {
      if (errorEl) errorEl.classList.add('hidden');
      if (pwdInput) pwdInput.value = '';
      this.openModal();
    } else {
      if (errorEl) {
        errorEl.classList.remove('hidden');
        errorEl.textContent = '❌ Contraseña incorrecta. Inténtalo de nuevo.';
      }
      if (pwdInput) {
        pwdInput.focus();
        pwdInput.select();
      }
    }
  },

  togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      btn.innerHTML = '<i data-lucide="eye-off" class="w-4 h-4"></i>';
    } else {
      input.type = 'password';
      btn.innerHTML = '<i data-lucide="eye" class="w-4 h-4"></i>';
    }
    if (window.lucide) lucide.createIcons();
  },

  switchTab(tab, btn) {
    this.currentTab = tab;
    document.querySelectorAll('.admin-tab').forEach(b => {
      b.classList.remove('bg-white', 'shadow-xs', 'text-wuits-celeste');
      b.classList.add('text-slate-600');
    });
    if (btn) {
      btn.classList.add('bg-white', 'shadow-xs', 'text-wuits-celeste');
      btn.classList.remove('text-slate-600');
    }
    this.renderCurrentTab();
  },

  renderCurrentTab() {
    const container = document.getElementById('adminTabContent');
    if (!container) return;

    if (this.currentTab === 'dashboard') {
      this.renderDashboard(container);
    } else if (this.currentTab === 'products') {
      this.renderProducts(container);
    } else if (this.currentTab === 'orders') {
      this.renderOrders(container);
    } else if (this.currentTab === 'distributors') {
      this.renderDistributors(container);
    } else if (this.currentTab === 'settings') {
      this.renderSettings(container);
    }

    if (window.lucide) lucide.createIcons();
  },

  // 1. DASHBOARD
  renderDashboard(container) {
    const prods = App.data.products || [];
    const orders = App.data.orders || [];
    const distributors = App.data.distributors || [];

    const totalStock = prods.reduce((sum, p) => sum + (p.stock || 0), 0);
    const totalInventoryValue = prods.reduce((sum, p) => sum + ((p.price || 0) * (p.stock || 0)), 0);
    const totalSalesValue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

    container.innerHTML = `
      <div class="space-y-6">
        
        <div class="p-6 rounded-3xl bg-gradient-to-r from-wuits-celeste via-wuits-fucsia to-wuits-amarillo text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <h3 class="text-xl sm:text-2xl font-black font-display">¡Bienvenido al Panel de Control de Wawitas!</h3>
            <p class="text-xs sm:text-sm text-white/90 mt-1 font-medium">Gestiona prendas, actualiza precios al por mayor y controla tus pedidos de WhatsApp en tiempo real.</p>
          </div>
          <button onclick="AdminView.openCreateProductModal()" class="px-5 py-2.5 rounded-2xl bg-white text-slate-900 font-black text-xs shadow-lg hover:bg-slate-50 transition-all flex items-center gap-1.5 flex-shrink-0">
            <i data-lucide="plus-circle" class="w-4 h-4 text-wuits-celeste"></i> Nueva Prenda
          </button>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div class="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-xs">
            <div class="w-10 h-10 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3">
              <i data-lucide="shopping-bag" class="w-5 h-5"></i>
            </div>
            <p class="text-xs text-slate-500 font-bold">Total Productos</p>
            <h4 class="text-2xl font-black text-slate-900 mt-1">${prods.length}</h4>
            <p class="text-[11px] text-emerald-600 font-semibold mt-1">10 categorías activas</p>
          </div>

          <div class="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-xs">
            <div class="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
              <i data-lucide="layers" class="w-5 h-5"></i>
            </div>
            <p class="text-xs text-slate-500 font-bold">Unidades en Stock</p>
            <h4 class="text-2xl font-black text-slate-900 mt-1">${totalStock}</h4>
            <p class="text-[11px] text-slate-500 font-semibold mt-1">Prendas en almacén</p>
          </div>

          <div class="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-xs">
            <div class="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
              <i data-lucide="dollar-sign" class="w-5 h-5"></i>
            </div>
            <p class="text-xs text-slate-500 font-bold">Valor de Inventario</p>
            <h4 class="text-2xl font-black text-slate-900 mt-1">S/ ${totalInventoryValue.toLocaleString('es-PE', { minimumFractionDigits: 2 })}</h4>
            <p class="text-[11px] text-emerald-600 font-semibold mt-1">Precio tienda</p>
          </div>

          <div class="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-xs">
            <div class="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-3">
              <i data-lucide="clipboard-check" class="w-5 h-5"></i>
            </div>
            <p class="text-xs text-slate-500 font-bold">Pedidos Registrados</p>
            <h4 class="text-2xl font-black text-slate-900 mt-1">${orders.length}</h4>
            <p class="text-[11px] text-slate-500 font-semibold mt-1">S/ ${totalSalesValue.toFixed(2)} total</p>
          </div>

        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <div class="lg:col-span-8 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-black text-sm text-slate-900">Últimos Pedidos Recibidos</h4>
              <button onclick="AdminView.switchTab('orders')" class="text-xs font-bold text-wuits-celeste hover:underline">Ver todos los pedidos</button>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 text-slate-500 uppercase font-black text-[10px]">
                  <tr>
                    <th class="p-2.5 rounded-l-xl">ID</th>
                    <th class="p-2.5">Cliente</th>
                    <th class="p-2.5">Ciudad</th>
                    <th class="p-2.5">Total</th>
                    <th class="p-2.5">Estado</th>
                    <th class="p-2.5 rounded-r-xl">Acción</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${orders.slice(0, 5).map(ord => {
                    const waChatUrl = `https://wa.me/51${ord.phone.replace(/\D/g, '')}?text=Hola%20${encodeURIComponent(ord.customerName)},%20te%20saludamos%20de%20Wawitas%20Moda%20Infantil%20respecto%20a%20tu%20pedido%20${ord.id}`;
                    return `
                      <tr>
                        <td class="p-2.5 font-bold font-mono text-slate-800">${ord.id}</td>
                        <td class="p-2.5 font-semibold text-slate-700">${ord.customerName}</td>
                        <td class="p-2.5 text-slate-500">${ord.city}</td>
                        <td class="p-2.5 font-black text-slate-900">S/ ${ord.total.toFixed(2)}</td>
                        <td class="p-2.5">
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            ord.status === 'Pago Verificado' ? 'bg-emerald-100 text-emerald-800' :
                            ord.status === 'En Preparación' ? 'bg-amber-100 text-amber-800' :
                            'bg-slate-100 text-slate-700'
                          }">
                            ${ord.status}
                          </span>
                        </td>
                        <td class="p-2.5">
                          <a href="${waChatUrl}" target="_blank" rel="noopener noreferrer" class="text-emerald-600 hover:text-emerald-800 font-bold flex items-center gap-1">
                            <i data-lucide="message-circle" class="w-3.5 h-3.5 fill-emerald-600"></i> Chat
                          </a>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="lg:col-span-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h4 class="font-black text-sm text-slate-900">Acciones Rápidas</h4>
            <div class="space-y-2 text-xs">
              <button onclick="AdminView.openCreateProductModal()" class="w-full p-3 rounded-2xl bg-sky-50 text-sky-800 font-bold hover:bg-sky-100 transition-all flex items-center gap-2">
                <i data-lucide="plus-circle" class="w-4 h-4 text-wuits-celeste"></i>
                <span>Crear Nueva Prenda</span>
              </button>
              <button onclick="AdminView.switchTab('settings')" class="w-full p-3 rounded-2xl bg-amber-50 text-amber-800 font-bold hover:bg-amber-100 transition-all flex items-center gap-2">
                <i data-lucide="smartphone" class="w-4 h-4 text-amber-600"></i>
                <span>Actualizar Números Yape / WhatsApp</span>
              </button>
              <button onclick="AdminView.switchTab('distributors')" class="w-full p-3 rounded-2xl bg-pink-50 text-pink-800 font-bold hover:bg-pink-100 transition-all flex items-center gap-2">
                <i data-lucide="users" class="w-4 h-4 text-wuits-fucsia"></i>
                <span>Solicitudes Mayoristas (${distributors.length})</span>
              </button>
              <button onclick="AdminView.exportDatabase()" class="w-full p-3 rounded-2xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-all flex items-center gap-2">
                <i data-lucide="download" class="w-4 h-4"></i>
                <span>Exportar Base de Datos (JSON)</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    `;
  },

  // 2. PRODUCTOS
  renderProducts(container) {
    const prods = App.data.products || [];

    container.innerHTML = `
      <div class="space-y-5">
        
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <div class="relative w-full sm:w-64">
              <input 
                type="text" 
                id="adminProdSearch" 
                placeholder="Buscar por nombre, SKU o categoría..." 
                class="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-wuits-celeste"
                oninput="AdminView.filterProductsTable(this.value)"
              >
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
            </div>

            <select id="adminProdCatFilter" onchange="AdminView.filterProductsTable()" class="text-xs bg-white border border-slate-200 rounded-xl px-3 py-2 outline-none">
              <option value="all">Todas las categorías</option>
              <option value="Vestidos y faldas">Vestidos y faldas</option>
              <option value="Conjuntos infantiles">Conjuntos infantiles</option>
              <option value="Polos y camisetas">Polos y camisetas</option>
              <option value="Casacas y poleras">Casacas y poleras</option>
              <option value="Jeans infantiles">Jeans infantiles</option>
              <option value="Pantalones y joggers">Pantalones y joggers</option>
              <option value="Ropa de temporada">Ropa de temporada</option>
              <option value="Ofertas">Ofertas</option>
            </select>
          </div>

          <button onclick="AdminView.openCreateProductModal()" class="btn-wuits-primary px-5 py-2.5 rounded-xl font-black text-xs flex items-center gap-1.5 shadow-md flex-shrink-0">
            <i data-lucide="plus" class="w-4 h-4"></i> Agregar Producto
          </button>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left" id="adminProductsTable">
              <thead class="bg-slate-100 text-slate-600 uppercase font-black text-[10px] tracking-wider">
                <tr>
                  <th class="p-3">Prenda</th>
                  <th class="p-3">Categoría</th>
                  <th class="p-3">Precio Menor</th>
                  <th class="p-3">Precio Mayor</th>
                  <th class="p-3 text-center">Stock</th>
                  <th class="p-3">Tallas</th>
                  <th class="p-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100" id="adminProductsTableBody">
                ${this.generateProductRowsHtml(prods)}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  generateProductRowsHtml(prods) {
    return prods.map(p => `
      <tr class="hover:bg-slate-50/80 transition-colors">
        <td class="p-3">
          <div class="flex items-center gap-3">
            <img src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-xl object-cover border border-slate-200 flex-shrink-0">
            <div class="max-w-xs">
              <h5 class="font-bold text-slate-800 truncate">${p.name}</h5>
              <span class="text-[10px] text-slate-400 font-mono">SKU: ${p.sku}</span>
            </div>
          </div>
        </td>
        <td class="p-3 font-semibold text-slate-600">${p.category}</td>
        <td class="p-3">
          <span class="font-black text-slate-900">S/ ${p.price.toFixed(2)}</span>
          ${p.promoPrice ? `
            <div class="text-[10px] text-rose-600 font-bold">Oferta: S/ ${p.promoPrice.toFixed(2)}</div>
          ` : ''}
        </td>
        <td class="p-3 font-black text-amber-800">
          S/ ${p.wholesalePrice.toFixed(2)}
        </td>
        <td class="p-3 text-center">
          <div class="inline-flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-lg">
            <button onclick="AdminView.updateStock('${p.id}', -1)" class="w-4 h-4 rounded bg-white text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200">-</button>
            <span class="font-bold text-xs min-w-6">${p.stock}</span>
            <button onclick="AdminView.updateStock('${p.id}', 1)" class="w-4 h-4 rounded bg-white text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200">+</button>
          </div>
        </td>
        <td class="p-3">
          <div class="flex items-center gap-1 flex-wrap max-w-xs">
            ${(p.sizes || []).map(sz => `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-bold">${sz}</span>`).join('')}
          </div>
        </td>
        <td class="p-3 text-right">
          <div class="inline-flex items-center gap-1">
            <button onclick="AdminView.openEditProductModal('${p.id}')" class="p-1.5 rounded-lg text-slate-500 hover:text-wuits-celeste hover:bg-sky-50" title="Editar">
              <i data-lucide="edit-3" class="w-4 h-4"></i>
            </button>
            <button onclick="AdminView.deleteProduct('${p.id}')" class="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50" title="Eliminar">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  filterProductsTable(query = '') {
    const searchVal = query || (document.getElementById('adminProdSearch') ? document.getElementById('adminProdSearch').value : '');
    const catVal = document.getElementById('adminProdCatFilter') ? document.getElementById('adminProdCatFilter').value : 'all';
    
    let prods = [...(App.data.products || [])];

    if (searchVal) {
      const q = searchVal.toLowerCase();
      prods = prods.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    if (catVal !== 'all') {
      prods = prods.filter(p => p.category === catVal);
    }

    const tbody = document.getElementById('adminProductsTableBody');
    if (tbody) {
      tbody.innerHTML = this.generateProductRowsHtml(prods);
      if (window.lucide) lucide.createIcons();
    }
  },

  async updateStock(productId, delta) {
    const prod = (App.data.products || []).find(p => p.id === productId);
    if (!prod) return;
    const newStock = Math.max(0, (prod.stock || 0) + delta);
    prod.stock = newStock;

    try {
      await API.updateProduct(productId, { stock: newStock });
      this.filterProductsTable();
      App.renderCatalog();
    } catch (err) {
      console.error('Error actualizando stock:', err);
    }
  },

  openCreateProductModal() {
    this.editingProductId = null;
    this.showProductFormModal({
      name: '',
      sku: 'WAW-' + Math.floor(Math.random() * 900 + 100),
      category: 'Vestidos y faldas',
      gender: 'Niña',
      ageRange: '2 a 6 años',
      price: 45.00,
      promoPrice: '',
      wholesalePrice: 28.00,
      stock: 20,
      badge: 'Nuevo',
      material: '100% Algodón Peruano',
      care: 'Lavar en agua fría. No usar lejía.',
      image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80',
      description: 'Hermosa prenda infantil de alta confección nacional.',
      sizes: ['2', '4', '6', '8']
    }, 'Crear Nueva Prenda');
  },

  openEditProductModal(productId) {
    const prod = (App.data.products || []).find(p => p.id === productId);
    if (!prod) return;
    this.editingProductId = productId;
    this.showProductFormModal(prod, `Editar Prenda: ${prod.name}`);
  },

  showProductFormModal(data, title) {
    let modalEl = document.getElementById('adminProductFormModal');
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.id = 'adminProductFormModal';
      modalEl.className = 'fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto';
      document.body.appendChild(modalEl);
    }

    const allSizes = ['0-3M', '3-6M', '6-12M', '2T', '2', '4', '6', '8', '10', '12', '14'];

    modalEl.innerHTML = `
      <div class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 modal-enter my-auto border border-slate-100 max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        
        <div class="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <h4 class="font-black text-base text-slate-900">${title}</h4>
          <button onclick="document.getElementById('adminProductFormModal').remove()" class="text-slate-400 hover:text-slate-700">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <form onsubmit="AdminView.handleProductFormSubmit(event)" class="space-y-4 text-xs font-semibold">
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Nombre del Producto</label>
              <input type="text" name="name" required value="${data.name}" placeholder="Ej: Vestido Floral Primavera" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-wuits-celeste">
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Código SKU</label>
              <input type="text" name="sku" required value="${data.sku}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono outline-none focus:ring-1 focus:ring-wuits-celeste">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Categoría</label>
              <select name="category" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
                ${['Vestidos y faldas', 'Conjuntos infantiles', 'Polos y camisetas', 'Casacas y poleras', 'Jeans infantiles', 'Pantalones y joggers', 'Ropa de temporada', 'Ofertas'].map(cat => `
                  <option value="${cat}" ${data.category === cat ? 'selected' : ''}>${cat}</option>
                `).join('')}
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Género</label>
              <select name="gender" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
                <option value="Niña" ${data.gender === 'Niña' ? 'selected' : ''}>Niña</option>
                <option value="Niño" ${data.gender === 'Niño' ? 'selected' : ''}>Niño</option>
                <option value="Unisex" ${data.gender === 'Unisex' ? 'selected' : ''}>Unisex / Bebé</option>
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Rango de Edad</label>
              <select name="ageRange" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
                <option value="0 a 24 meses" ${data.ageRange === '0 a 24 meses' ? 'selected' : ''}>0 a 24 meses</option>
                <option value="2 a 6 años" ${data.ageRange === '2 a 6 años' ? 'selected' : ''}>2 a 6 años</option>
                <option value="7 a 14 años" ${data.ageRange === '7 a 14 años' ? 'selected' : ''}>7 a 14 años</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Precio Normal (S/)</label>
              <input type="number" step="0.5" name="price" required value="${data.price}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Precio Oferta (S/)</label>
              <input type="number" step="0.5" name="promoPrice" value="${data.promoPrice || ''}" placeholder="Opcional" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Precio Mayor (S/)</label>
              <input type="number" step="0.5" name="wholesalePrice" required value="${data.wholesalePrice}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Stock (Unidades)</label>
              <input type="number" name="stock" required value="${data.stock}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Tallas Disponibles</label>
            <div class="flex flex-wrap gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              ${allSizes.map(sz => `
                <label class="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                  <input type="checkbox" name="sizes" value="${sz}" ${(data.sizes || []).includes(sz) ? 'checked' : ''} class="rounded text-wuits-celeste">
                  <span>${sz}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">URL de la Fotografía</label>
            <input type="url" name="image" required value="${data.image}" placeholder="https://..." class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
          </div>

          <div>
            <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Material y Confección</label>
            <input type="text" name="material" required value="${data.material}" placeholder="100% Algodón Pima Peruano" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
          </div>

          <div>
            <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Descripción de la Prenda</label>
            <textarea name="description" rows="2" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">${data.description || ''}</textarea>
          </div>

          <div class="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button type="button" onclick="document.getElementById('adminProductFormModal').remove()" class="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50">
              Cancelar
            </button>
            <button type="submit" class="btn-wuits-primary px-6 py-2.5 rounded-xl font-black shadow-md">
              Guardar Prenda
            </button>
          </div>

        </form>

      </div>
    `;

    if (window.lucide) lucide.createIcons();
  },

  async handleProductFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const checkedSizes = [];
    form.querySelectorAll('input[name="sizes"]:checked').forEach(cb => checkedSizes.push(cb.value));

    const payload = {
      name: formData.get('name'),
      sku: formData.get('sku'),
      category: formData.get('category'),
      gender: formData.get('gender'),
      ageRange: formData.get('ageRange'),
      price: parseFloat(formData.get('price')),
      promoPrice: formData.get('promoPrice') ? parseFloat(formData.get('promoPrice')) : null,
      wholesalePrice: parseFloat(formData.get('wholesalePrice')),
      stock: parseInt(formData.get('stock'), 10),
      sizes: checkedSizes.length ? checkedSizes : ['2', '4', '6'],
      image: formData.get('image'),
      gallery: [formData.get('image')],
      material: formData.get('material'),
      description: formData.get('description'),
      isFeatured: true
    };

    try {
      if (this.editingProductId) {
        await API.updateProduct(this.editingProductId, payload);
        const idx = App.data.products.findIndex(p => p.id === this.editingProductId);
        if (idx !== -1) App.data.products[idx] = { ...App.data.products[idx], ...payload };
        alert('¡Prenda actualizada con éxito!');
      } else {
        const created = await API.createProduct(payload);
        App.data.products.unshift(created);
        alert('¡Prenda creada y publicada en el catálogo!');
      }

      const modalEl = document.getElementById('adminProductFormModal');
      if (modalEl) modalEl.remove();

      this.renderCurrentTab();
      App.renderCatalog();
      App.renderFeaturedProducts();
    } catch (err) {
      alert('Error guardando la prenda: ' + err.message);
    }
  },

  async deleteProduct(productId) {
    if (!confirm('¿Estás seguro de eliminar este producto del catálogo?')) return;

    try {
      await API.deleteProduct(productId);
      App.data.products = App.data.products.filter(p => p.id !== productId);
      this.renderCurrentTab();
      App.renderCatalog();
      App.renderFeaturedProducts();
      alert('Producto eliminado correctamente.');
    } catch (err) {
      alert('Error eliminando producto: ' + err.message);
    }
  },

  // 3. PEDIDOS WHATSAPP
  renderOrders(container) {
    const orders = App.data.orders || [];

    container.innerHTML = `
      <div class="space-y-4">
        
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-black text-sm text-slate-900">Historial de Pedidos Realizados</h4>
            <p class="text-xs text-slate-500">Pedidos finalizados a través de la tienda web y WhatsApp.</p>
          </div>
          <span class="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
            Total: ${orders.length} pedidos
          </span>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left">
              <thead class="bg-slate-100 text-slate-600 uppercase font-black text-[10px] tracking-wider">
                <tr>
                  <th class="p-3">Pedido</th>
                  <th class="p-3">Fecha</th>
                  <th class="p-3">Cliente</th>
                  <th class="p-3">Prendas</th>
                  <th class="p-3">Total</th>
                  <th class="p-3">Pago</th>
                  <th class="p-3">Estado</th>
                  <th class="p-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${orders.length === 0 ? `
                  <tr><td colspan="8" class="p-6 text-center text-slate-400">No hay pedidos registrados aún.</td></tr>
                ` : orders.map(ord => {
                  const cleanPhone = (ord.phone || '').replace(/\D/g, '');
                  const waChatUrl = `https://wa.me/51${cleanPhone}?text=Hola%20${encodeURIComponent(ord.customerName)},%20te%20saludamos%20de%20Wawitas%20Moda%20Infantil%20respecto%20a%20tu%20pedido%20${ord.id}`;
                  return `
                    <tr class="hover:bg-slate-50/80 transition-colors">
                      <td class="p-3 font-mono font-bold text-slate-800">${ord.id}</td>
                      <td class="p-3 text-slate-500">${new Date(ord.date).toLocaleDateString('es-PE')}</td>
                      <td class="p-3 font-semibold text-slate-700">
                        <div>${ord.customerName}</div>
                        <div class="text-[10px] text-slate-400">${ord.phone} • ${ord.city}</div>
                      </td>
                      <td class="p-3">
                        <div class="text-[11px] text-slate-600">
                          ${(ord.items || []).map(it => `• ${it.name} (${it.size}) x${it.quantity}`).join('<br>')}
                        </div>
                      </td>
                      <td class="p-3 font-black text-slate-900 text-sm">
                        S/ ${ord.total.toFixed(2)}
                      </td>
                      <td class="p-3">
                        <span class="px-2 py-0.5 rounded-full bg-slate-100 font-bold text-[10px] text-slate-700">
                          ${ord.paymentMethod}
                        </span>
                      </td>
                      <td class="p-3">
                        <select 
                          onchange="AdminView.updateOrderStatus('${ord.id}', this.value)"
                          class="text-[11px] font-bold rounded-lg px-2 py-1 border border-slate-200 outline-none ${
                            ord.status === 'Pago Verificado' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                            ord.status === 'En Preparación' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                            ord.status === 'Despachado' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                            'bg-slate-50 text-slate-700'
                          }"
                        >
                          <option value="Pendiente" ${ord.status === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                          <option value="Pago Verificado" ${ord.status === 'Pago Verificado' ? 'selected' : ''}>Pago Verificado</option>
                          <option value="En Preparación" ${ord.status === 'En Preparación' ? 'selected' : ''}>En Preparación</option>
                          <option value="Despachado" ${ord.status === 'Despachado' ? 'selected' : ''}>Despachado</option>
                          <option value="Entregado" ${ord.status === 'Entregado' ? 'selected' : ''}>Entregado</option>
                        </select>
                      </td>
                      <td class="p-3 text-right">
                        <a 
                          href="${waChatUrl}" 
                          target="_blank"
                          rel="noopener noreferrer"
                          class="btn-wuits-whatsapp px-3 py-1.5 rounded-xl font-bold text-[11px] inline-flex items-center gap-1 shadow-xs"
                        >
                          <i data-lucide="message-circle" class="w-3.5 h-3.5 fill-white"></i> WhatsApp
                        </a>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  async updateOrderStatus(orderId, status) {
    try {
      await API.updateOrderStatus(orderId, status);
      const ord = (App.data.orders || []).find(o => o.id === orderId);
      if (ord) ord.status = status;
      alert(`Estado del pedido ${orderId} actualizado a "${status}".`);
    } catch (err) {
      alert('Error al actualizar estado: ' + err.message);
    }
  },

  // 4. DISTRIBUIDORES
  renderDistributors(container) {
    const list = App.data.distributors || [];

    container.innerHTML = `
      <div class="space-y-4">
        
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-black text-sm text-slate-900">Solicitudes de Clientes Mayoristas</h4>
            <p class="text-xs text-slate-500">Contactos interesados en comprar por docena y fardos.</p>
          </div>
          <span class="text-xs font-bold bg-pink-50 text-pink-700 px-3 py-1 rounded-full">
            ${list.length} Solicitudes
          </span>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left">
              <thead class="bg-slate-100 text-slate-600 uppercase font-black text-[10px]">
                <tr>
                  <th class="p-3">Negocio / Nombre</th>
                  <th class="p-3">WhatsApp</th>
                  <th class="p-3">Ciudad</th>
                  <th class="p-3">Tipo de Venta</th>
                  <th class="p-3">Mensaje</th>
                  <th class="p-3 text-right">Contactar</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${list.length === 0 ? `
                  <tr><td colspan="6" class="p-6 text-center text-slate-400">No hay solicitudes registradas aún.</td></tr>
                ` : list.map(item => {
                  const cleanPhone = (item.phone || '').replace(/\D/g, '');
                  const waUrl = `https://wa.me/51${cleanPhone}?text=Hola%20${encodeURIComponent(item.businessName)},%20te%20saludamos%20de%20Wawitas%20Moda%20Infantil.%20Recibimos%20tu%20solicitud%20para%20distribuidor%20mayorista`;
                  return `
                    <tr class="hover:bg-slate-50/80 transition-colors">
                      <td class="p-3 font-bold text-slate-800">${item.businessName}</td>
                      <td class="p-3 font-mono text-slate-600">${item.phone}</td>
                      <td class="p-3 text-slate-600">${item.city}</td>
                      <td class="p-3 font-semibold text-slate-600">${item.businessType || 'Tienda'}</td>
                      <td class="p-3 text-slate-500 max-w-xs truncate">${item.message || 'Sin mensaje'}</td>
                      <td class="p-3 text-right">
                        <a 
                          href="${waUrl}" 
                          target="_blank"
                          rel="noopener noreferrer"
                          class="btn-wuits-whatsapp px-3 py-1.5 rounded-xl font-bold text-[11px] inline-flex items-center gap-1 shadow-xs"
                        >
                          <i data-lucide="message-circle" class="w-3.5 h-3.5 fill-white"></i> WhatsApp
                        </a>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  // 5. CONFIGURACIÓN
  renderSettings(container) {
    const s = App.data.settings || {};
    const fbConfig = window.FirebaseService ? window.FirebaseService.getConfig() : {};
    const isFbActive = window.FirebaseService && window.FirebaseService.isInitialized;

    container.innerHTML = `
      <div class="space-y-6 max-w-3xl">
        
        <!-- SECCIÓN 1: SINCRONIZACIÓN EN LA NUBE CON FIREBASE -->
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-black text-xl">
                🔥
              </div>
              <div>
                <h4 class="font-black text-sm text-slate-900">Base de Datos en la Nube (Firebase Firestore)</h4>
                <p class="text-xs text-slate-500">Sincroniza tus productos, precios y pedidos en tiempo real con todos los celulares.</p>
              </div>
            </div>
            <div>
              ${isFbActive ? `
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Conectado en Tiempo Real
                </span>
              ` : `
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                  <span class="w-2 h-2 rounded-full bg-slate-400"></span> Modo Local (Sin Conexión Nube)
                </span>
              `}
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-2">
            <p class="font-bold">💡 ¿Por qué conectar Firebase Firestore?</p>
            <p class="text-[11px] leading-relaxed">
              Netlify aloja tu página web gratis, pero para que cuando agregues o modifiques un producto en este panel se actualice <strong>al instante en los celulares de todos tus clientes</strong> (sin volver a subir ningún archivo ZIP), necesitas conectar tu proyecto gratuito de Firebase.
            </p>
          </div>

          <form onsubmit="AdminView.saveFirebaseConfig(event)" class="space-y-4">
            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">
                Pegar bloque de configuración de Firebase (Autocompleta los campos abajo)
              </label>
              <textarea 
                id="firebaseRawPaste" 
                rows="2" 
                placeholder="Pega aquí el bloque const firebaseConfig = { ... } o el JSON de Firebase Console" 
                class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono text-[11px] outline-none"
                oninput="AdminView.parseFirebasePaste(this.value)"
              ></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">API Key</label>
                <input type="text" id="fb_apiKey" name="apiKey" value="${fbConfig.apiKey || ''}" placeholder="AIzaSy..." class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono outline-none">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Project ID</label>
                <input type="text" id="fb_projectId" name="projectId" value="${fbConfig.projectId || ''}" placeholder="wawitas-moda" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono outline-none">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Auth Domain</label>
                <input type="text" id="fb_authDomain" name="authDomain" value="${fbConfig.authDomain || ''}" placeholder="wawitas-moda.firebaseapp.com" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono outline-none">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Storage Bucket</label>
                <input type="text" id="fb_storageBucket" name="storageBucket" value="${fbConfig.storageBucket || ''}" placeholder="wawitas-moda.appspot.com" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono outline-none">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Messaging Sender ID</label>
                <input type="text" id="fb_messagingSenderId" name="messagingSenderId" value="${fbConfig.messagingSenderId || ''}" placeholder="123456789" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono outline-none">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">App ID</label>
                <input type="text" id="fb_appId" name="appId" value="${fbConfig.appId || ''}" placeholder="1:123456:web:abcd..." class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono outline-none">
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <div class="flex items-center gap-2">
                ${isFbActive ? `
                  <button type="button" onclick="AdminView.seedCatalogToFirebase()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-colors">
                    <i data-lucide="cloud-upload" class="w-3.5 h-3.5"></i> Subir Catálogo a Firebase en 1 Clic
                  </button>
                  <button type="button" onclick="AdminView.disconnectFirebase()" class="px-3 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-red-500 hover:bg-red-50 transition-colors">
                    Desconectar
                  </button>
                ` : ''}
              </div>

              <button type="submit" class="btn-wuits-primary px-5 py-2 rounded-xl font-bold text-xs shadow-md flex items-center gap-1.5">
                <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Guardar y Conectar Firebase
              </button>
            </div>
          </form>
        </div>

        <!-- SECCIÓN 2: DATOS GENERALES DE LA TIENDA -->
        <div>
          <h4 class="font-black text-sm text-slate-900">Configuración General de la Tienda</h4>
          <p class="text-xs text-slate-500">Actualiza los datos de contacto, cuentas bancarias y tarifas de envío.</p>
        </div>

        <form onsubmit="AdminView.handleSettingsSubmit(event)" class="space-y-4 text-xs font-semibold bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Nombre Comercial</label>
              <input type="text" name="storeName" value="${s.storeName || 'Wawitas Moda Infantil'}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">WhatsApp de Ventas (+51)</label>
              <input type="text" name="whatsappNumber" value="${s.whatsappNumber || '51905671852'}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono outline-none">
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Mensaje del Banner Superior (Top Bar)</label>
            <input type="text" name="topBannerText" value="${s.topBannerText || ''}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Envío Gratis Desde (S/)</label>
              <input type="number" name="freeShippingThreshold" value="${s.freeShippingThreshold || 120}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Costo Envío Lima (S/)</label>
              <input type="number" name="shippingCostLima" value="${s.shippingCostLima || 10}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>

            <div>
              <label class="block text-[11px] font-black text-slate-700 uppercase mb-1">Costo Envío Provincia (S/)</label>
              <input type="number" name="shippingCostProvincia" value="${s.shippingCostProvincia || 18}" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none">
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-purple-50/60 border border-purple-200 space-y-3">
            <h5 class="font-black text-xs text-purple-900 uppercase">Datos de Yape y Plin</h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Número Yape / Plin</label>
                <input type="text" name="yapeNumber" value="${s.yapeNumber || '905 671 852'}" class="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 outline-none font-mono">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Titular de Cuenta</label>
                <input type="text" name="yapeHolder" value="${s.yapeHolder || 'Wawitas Moda Infantil S.A.C.'}" class="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 outline-none">
              </div>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-3">
            <h5 class="font-black text-xs text-blue-900 uppercase">Cuentas Bancarias</h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Cuenta Corriente BCP</label>
                <input type="text" name="bcpAccount" value="${s.bcpAccount || '193-98234821-0-45'}" class="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 outline-none font-mono">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">CCI Interbancario BCP</label>
                <input type="text" name="bcpCCI" value="${s.bcpCCI || '002-193-0098234821045-12'}" class="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 outline-none font-mono">
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-slate-100">
            <button type="button" onclick="AdminView.resetToDemoCatalog()" class="text-xs text-red-500 hover:underline font-bold">
              Restablecer Catálogo Demo Original
            </button>
            <button type="submit" class="btn-wuits-primary px-6 py-2.5 rounded-xl font-black shadow-md">
              Guardar Cambios de Configuración
            </button>
          </div>

        </form>

        <!-- SECCIÓN 3: SEGURIDAD Y CONTRASEÑA DEL PANEL -->
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">
              <i data-lucide="key" class="w-5 h-5"></i>
            </div>
            <div>
              <h4 class="font-black text-sm text-slate-900">Seguridad y Contraseña del Panel de Control</h4>
              <p class="text-xs text-slate-500">Solo quien tenga esta contraseña podrá ingresar a administrar la tienda.</p>
            </div>
          </div>

          <form onsubmit="AdminView.handlePasswordChange(event)" class="space-y-3 pt-2">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Nueva Contraseña</label>
                <div class="relative flex items-center">
                  <input 
                    type="password" 
                    id="newAdminPassword" 
                    required 
                    minlength="4" 
                    placeholder="Mínimo 4 caracteres" 
                    class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none pr-9 text-xs"
                  >
                  <button type="button" onclick="AdminView.togglePasswordVisibility('newAdminPassword', this)" class="absolute right-2.5 text-slate-400 hover:text-slate-700 p-1">
                    <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600 mb-1">Repetir Nueva Contraseña</label>
                <div class="relative flex items-center">
                  <input 
                    type="password" 
                    id="confirmAdminPassword" 
                    required 
                    minlength="4" 
                    placeholder="Confirmar contraseña" 
                    class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none pr-9 text-xs"
                  >
                  <button type="button" onclick="AdminView.togglePasswordVisibility('confirmAdminPassword', this)" class="absolute right-2.5 text-slate-400 hover:text-slate-700 p-1">
                    <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <p class="text-[11px] text-slate-400 font-medium">Contraseña predeterminada actual: <code class="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-mono font-bold">${AdminView.getStoredPassword()}</code></p>
              <button type="submit" class="btn-wuits-primary px-5 py-2 rounded-xl font-bold text-xs shadow-md flex items-center justify-center gap-1.5">
                <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Cambiar Contraseña
              </button>
            </div>
          </form>
        </div>

      </div>
    `;
  },

  parseFirebasePaste(text) {
    if (!text) return;
    const extract = (key) => {
      const match = text.match(new RegExp(`${key}["']?\\s*:\\s*["']([^"']+)["']`));
      return match ? match[1] : '';
    };

    const apiKey = extract('apiKey');
    const authDomain = extract('authDomain');
    const projectId = extract('projectId');
    const storageBucket = extract('storageBucket');
    const messagingSenderId = extract('messagingSenderId');
    const appId = extract('appId');

    if (apiKey) document.getElementById('fb_apiKey').value = apiKey;
    if (authDomain) document.getElementById('fb_authDomain').value = authDomain;
    if (projectId) document.getElementById('fb_projectId').value = projectId;
    if (storageBucket) document.getElementById('fb_storageBucket').value = storageBucket;
    if (messagingSenderId) document.getElementById('fb_messagingSenderId').value = messagingSenderId;
    if (appId) document.getElementById('fb_appId').value = appId;
  },

  async saveFirebaseConfig(e) {
    e.preventDefault();
    const config = {
      apiKey: document.getElementById('fb_apiKey').value.trim(),
      projectId: document.getElementById('fb_projectId').value.trim(),
      authDomain: document.getElementById('fb_authDomain').value.trim(),
      storageBucket: document.getElementById('fb_storageBucket').value.trim(),
      messagingSenderId: document.getElementById('fb_messagingSenderId').value.trim(),
      appId: document.getElementById('fb_appId').value.trim()
    };

    if (!config.apiKey || !config.projectId) {
      alert('Por favor ingresa al menos la API Key y el Project ID de Firebase.');
      return;
    }

    try {
      const ok = FirebaseService.saveConfig(config);
      if (ok) {
        API.isFirebaseActive = true;
        alert('🔥 ¡Firebase conectado exitosamente!\n\nAhora puedes presionar "Subir Catálogo a Firebase en 1 Clic" para sincronizar tus prendas iniciales.');
        // Re-sincronizar datos
        await API.init();
        this.renderCurrentTab();
      } else {
        alert('No se pudo conectar a Firebase. Por favor verifica las credenciales y las reglas de Firestore.');
      }
    } catch (err) {
      alert('Error al conectar Firebase: ' + err.message);
    }
  },

  async seedCatalogToFirebase() {
    if (!FirebaseService.isInitialized) {
      alert('Primero debes conectar Firebase ingresando tus credenciales.');
      return;
    }

    if (!confirm('¿Deseas subir todos los productos y configuraciones actuales a Firebase Firestore? Esto sincronizará tu catálogo en la nube para todos los clientes.')) {
      return;
    }

    try {
      const prods = App.data.products || window.DEFAULT_STORE_DATA.products;
      const settings = App.data.settings || window.DEFAULT_STORE_DATA.settings;
      await FirebaseService.seedInitialCatalog(prods, settings);
      alert('🎉 ¡Catálogo completo subido a Firebase Firestore con éxito!\n\nAhora cualquier cliente que abra tu enlace de Netlify verá exactamente estas prendas en tiempo real.');
    } catch (err) {
      alert('Error subiendo catálogo a Firebase: ' + err.message);
    }
  },

  disconnectFirebase() {
    if (!confirm('¿Deseas desconectar Firebase y volver al modo de almacenamiento local?')) return;
    FirebaseService.disconnect();
    API.isFirebaseActive = false;
    this.renderCurrentTab();
    alert('Firebase desconectado. La tienda está operando en modo local.');
  },

  async handlePasswordChange(e) {
    e.preventDefault();
    const p1 = document.getElementById('newAdminPassword').value.trim();
    const p2 = document.getElementById('confirmAdminPassword').value.trim();
    if (p1 !== p2) {
      alert('Las contraseñas no coinciden. Por favor verifica.');
      return;
    }
    if (p1.length < 4) {
      alert('La contraseña debe tener al menos 4 caracteres.');
      return;
    }

    try {
      await API.updateSettings({ adminPassword: p1 });
      App.data.settings = App.data.settings || {};
      App.data.settings.adminPassword = p1;
      localStorage.setItem('wawitas_custom_admin_pwd', p1);
      alert('🔒 ¡Contraseña del panel actualizada con éxito!\n\nA partir de ahora deberás ingresar con tu nueva clave: ' + p1);
      this.renderCurrentTab();
    } catch (err) {
      alert('Error guardando nueva contraseña: ' + err.message);
    }
  },

  async handleSettingsSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const payload = {
      storeName: formData.get('storeName'),
      whatsappNumber: formData.get('whatsappNumber'),
      topBannerText: formData.get('topBannerText'),
      freeShippingThreshold: parseFloat(formData.get('freeShippingThreshold')),
      shippingCostLima: parseFloat(formData.get('shippingCostLima')),
      shippingCostProvincia: parseFloat(formData.get('shippingCostProvincia')),
      yapeNumber: formData.get('yapeNumber'),
      yapeHolder: formData.get('yapeHolder'),
      bcpAccount: formData.get('bcpAccount'),
      bcpCCI: formData.get('bcpCCI')
    };

    try {
      await API.updateSettings(payload);
      App.data.settings = { ...App.data.settings, ...payload };
      App.applySettings();
      alert('¡Configuración de la tienda actualizada con éxito!');
    } catch (err) {
      alert('Error guardando configuración: ' + err.message);
    }
  },

  async resetToDemoCatalog() {
    if (!confirm('¿Restablecer todo el catálogo y pedidos a los datos iniciales de demostración?')) return;
    try {
      const reset = await API.resetDemo();
      App.data = reset;
      App.applySettings();
      this.renderCurrentTab();
      App.renderCatalog();
      App.renderFeaturedProducts();
      alert('Catálogo de demostración restablecido.');
    } catch (err) {
      alert('Error restableciendo catálogo: ' + err.message);
    }
  },

  exportDatabase() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(App.data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `wawitas_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }
};

window.AdminView = AdminView;
