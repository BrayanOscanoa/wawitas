// API Adapter para Wawitas Moda Infantil
// Soporte hibrido: Firebase Firestore (Nube en tiempo real) -> Node.js REST API -> LocalStorage Fallback

const API = {
  isServerAvailable: false,
  isFirebaseActive: false,

  async init() {
    // 1. Prioridad: Firebase Firestore (Sincronizacion en la nube en tiempo real)
    if (window.FirebaseService && FirebaseService.init()) {
      this.isFirebaseActive = true;
      console.log('🔥 Conectado a la base de datos en la nube (Firebase Firestore).');

      try {
        const [cloudProducts, cloudSettings, cloudOrders, cloudDistributors] = await Promise.all([
          FirebaseService.getProducts(),
          FirebaseService.getSettings(),
          FirebaseService.getOrders(),
          FirebaseService.getDistributors()
        ]);

        const defaultData = window.DEFAULT_STORE_DATA || { settings: {}, products: [], orders: [], distributors: [] };
        
        // Si la coleccion en Firebase esta vacia (recien creada), cargamos el catalogo por defecto
        const products = (cloudProducts && cloudProducts.length > 0) ? cloudProducts : defaultData.products;
        const settings = cloudSettings || defaultData.settings;
        const orders = cloudOrders || [];
        const distributors = cloudDistributors || [];

        const syncedData = { settings, products, orders, distributors };
        this.saveLocalData(syncedData);

        // Escuchar cambios en vivo desde Firestore para actualizar la tienda de los clientes
        FirebaseService.listenToProducts((liveProducts) => {
          if (liveProducts && liveProducts.length > 0 && window.App) {
            window.App.data.products = liveProducts;
            if (typeof window.App.renderCatalog === 'function') window.App.renderCatalog();
            if (typeof window.App.renderFeaturedProducts === 'function') window.App.renderFeaturedProducts();
            if (window.AdminView && window.AdminView.currentTab === 'products') {
              window.AdminView.renderProducts(document.getElementById('adminTabContent'));
            }
          }
        });

        return syncedData;
      } catch (fbErr) {
        console.warn('Error leyendo Firestore, usando respaldo:', fbErr);
      }
    }

    // 2. Servidor local Node.js REST
    try {
      const res = await fetch('/api/data', { method: 'GET' });
      if (res.ok) {
        this.isServerAvailable = true;
        console.log('✅ Conectado al backend REST de Wawitas');
        return await res.json();
      }
    } catch (e) {
      this.isServerAvailable = false;
    }

    // 3. Respaldo Local (localStorage)
    console.log('ℹ️ Modo local activo (localStorage)');
    return this.getLocalData();
  },

  getLocalData() {
    const saved = localStorage.getItem('wuits_store_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing localStorage:', e);
      }
    }
    const initial = window.DEFAULT_STORE_DATA || { settings: {}, products: [], orders: [], distributors: [] };
    this.saveLocalData(initial);
    return initial;
  },

  saveLocalData(data) {
    localStorage.setItem('wuits_store_data', JSON.stringify(data));
  },

  async getData() {
    if (this.isFirebaseActive) {
      return {
        products: (await FirebaseService.getProducts()) || this.getLocalData().products,
        settings: (await FirebaseService.getSettings()) || this.getLocalData().settings,
        orders: (await FirebaseService.getOrders()) || this.getLocalData().orders,
        distributors: (await FirebaseService.getDistributors()) || this.getLocalData().distributors
      };
    }

    if (this.isServerAvailable) {
      try {
        const res = await fetch('/api/data');
        if (res.ok) return await res.json();
      } catch (e) {
        this.isServerAvailable = false;
      }
    }
    return this.getLocalData();
  },

  async createProduct(productData) {
    // 1. Firebase
    if (this.isFirebaseActive) {
      try {
        const prod = {
          ...productData,
          id: 'prod-' + Date.now(),
          sku: productData.sku || `WAW-${Date.now().toString().slice(-4)}`
        };
        const created = await FirebaseService.createProduct(prod);
        // Actualizar cache local
        const local = this.getLocalData();
        local.products.unshift(created);
        this.saveLocalData(local);
        return created;
      } catch (err) {
        console.error('Error creando en Firebase:', err);
      }
    }

    // 2. REST
    if (this.isServerAvailable) {
      try {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData)
        });
        if (res.ok) {
          const json = await res.json();
          return json.product;
        }
      } catch (e) {
        this.isServerAvailable = false;
      }
    }

    // 3. Local fallback
    const data = this.getLocalData();
    const newProd = {
      ...productData,
      id: 'prod-' + Date.now(),
      sku: productData.sku || `WAW-${Date.now().toString().slice(-4)}`
    };
    data.products.unshift(newProd);
    this.saveLocalData(data);
    return newProd;
  },

  async updateProduct(id, productData) {
    // 1. Firebase
    if (this.isFirebaseActive) {
      try {
        const updated = await FirebaseService.updateProduct(id, productData);
        const local = this.getLocalData();
        const idx = local.products.findIndex(p => p.id === id);
        if (idx !== -1) {
          local.products[idx] = { ...local.products[idx], ...productData, id };
          this.saveLocalData(local);
        }
        return updated;
      } catch (err) {
        console.error('Error actualizando en Firebase:', err);
      }
    }

    // 2. REST
    if (this.isServerAvailable) {
      try {
        const res = await fetch(`/api/products/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData)
        });
        if (res.ok) {
          const json = await res.json();
          return json.product;
        }
      } catch (e) {
        this.isServerAvailable = false;
      }
    }

    // 3. Local fallback
    const data = this.getLocalData();
    const idx = data.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      data.products[idx] = { ...data.products[idx], ...productData, id };
      this.saveLocalData(data);
      return data.products[idx];
    }
    throw new Error('Producto no encontrado');
  },

  async deleteProduct(id) {
    // 1. Firebase
    if (this.isFirebaseActive) {
      try {
        await FirebaseService.deleteProduct(id);
        const local = this.getLocalData();
        local.products = local.products.filter(p => p.id !== id);
        this.saveLocalData(local);
        return true;
      } catch (err) {
        console.error('Error eliminando en Firebase:', err);
      }
    }

    // 2. REST
    if (this.isServerAvailable) {
      try {
        const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
        if (res.ok) return true;
      } catch (e) {
        this.isServerAvailable = false;
      }
    }

    // 3. Local fallback
    const data = this.getLocalData();
    data.products = data.products.filter(p => p.id !== id);
    this.saveLocalData(data);
    return true;
  },

  async createOrder(orderData) {
    const newOrder = {
      ...orderData,
      id: 'ORD-' + Date.now().toString().slice(-4),
      date: new Date().toISOString(),
      status: 'Pendiente'
    };

    // 1. Firebase
    if (this.isFirebaseActive) {
      try {
        await FirebaseService.createOrder(newOrder);
      } catch (e) {
        console.error('Error guardando orden en Firebase:', e);
      }
    }

    // 2. REST
    if (this.isServerAvailable) {
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newOrder)
        });
      } catch (e) {
        this.isServerAvailable = false;
      }
    }

    // Local
    const data = this.getLocalData();
    if (!data.orders) data.orders = [];
    data.orders.unshift(newOrder);
    this.saveLocalData(data);
    return newOrder;
  },

  async updateOrderStatus(id, status) {
    if (this.isFirebaseActive) {
      try {
        await FirebaseService.updateOrderStatus(id, status);
      } catch (e) {
        console.error('Error actualizando orden en Firebase:', e);
      }
    }

    if (this.isServerAvailable) {
      try {
        const res = await fetch(`/api/orders/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status })
        });
        if (res.ok) {
          const json = await res.json();
          return json.order;
        }
      } catch (e) {
        this.isServerAvailable = false;
      }
    }

    const data = this.getLocalData();
    const order = data.orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      this.saveLocalData(data);
      return order;
    }
    throw new Error('Orden no encontrada');
  },

  async submitDistributor(distributorData) {
    const inquiry = {
      ...distributorData,
      id: 'DIST-' + Date.now().toString().slice(-4),
      date: new Date().toISOString(),
      status: 'Nuevo'
    };

    if (this.isFirebaseActive) {
      try {
        await FirebaseService.submitDistributor(inquiry);
      } catch (e) {
        console.error('Error en Firebase distributor:', e);
      }
    }

    if (this.isServerAvailable) {
      try {
        await fetch('/api/distributors', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(distributorData)
        });
      } catch (e) {
        this.isServerAvailable = false;
      }
    }

    const data = this.getLocalData();
    if (!data.distributors) data.distributors = [];
    data.distributors.unshift(inquiry);
    this.saveLocalData(data);
    return inquiry;
  },

  async updateSettings(settings) {
    if (this.isFirebaseActive) {
      try {
        await FirebaseService.updateSettings(settings);
      } catch (e) {
        console.error('Error actualizando settings en Firebase:', e);
      }
    }

    if (this.isServerAvailable) {
      try {
        await fetch('/api/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(settings)
        });
      } catch (e) {
        this.isServerAvailable = false;
      }
    }

    const data = this.getLocalData();
    data.settings = { ...data.settings, ...settings };
    this.saveLocalData(data);
    return data.settings;
  },

  async resetDemo() {
    const initial = JSON.parse(JSON.stringify(window.DEFAULT_STORE_DATA));
    this.saveLocalData(initial);

    if (this.isFirebaseActive) {
      try {
        await FirebaseService.seedInitialCatalog(initial.products, initial.settings);
      } catch (e) {
        console.error('Error reseteando Firebase:', e);
      }
    }

    if (this.isServerAvailable) {
      try {
        await fetch('/api/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(initial.settings)
        });
      } catch (e) {}
    }
    return initial;
  }
};

window.API = API;
