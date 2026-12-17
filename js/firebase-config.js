// Wawitas Moda Infantil - Adaptador Oficial de Firebase Firestore
// Permite sincronización en tiempo real entre el panel y todos los celulares de los clientes

const FirebaseService = {
  db: null,
  isInitialized: false,
  _unsubscribeProducts: null,

  // Configuración de Firebase (se puede configurar desde el panel de admin o directamente aquí)
  getConfig() {
    const saved = localStorage.getItem('wawitas_firebase_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return window.FIREBASE_CONFIG || {
      apiKey: "AIzaSyD5oulXCYyq8URN-BR38Vlf6P4WyZvD5FY",
      authDomain: "wawitas-moda-infantil.firebaseapp.com",
      projectId: "wawitas-moda-infantil",
      storageBucket: "wawitas-moda-infantil.firebasestorage.app",
      messagingSenderId: "431319788984",
      appId: "1:431319788984:web:12a633b78e4155937bb34d",
      measurementId: "G-NPR1248VLN"
    };
  },

  saveConfig(config) {
    localStorage.setItem('wawitas_firebase_config', JSON.stringify(config));
    return this.init();
  },

  disconnect() {
    localStorage.removeItem('wawitas_firebase_config');
    this.isInitialized = false;
    this.db = null;
    if (this._unsubscribeProducts) {
      this._unsubscribeProducts();
      this._unsubscribeProducts = null;
    }
    console.log('Firebase desconectado. Cambiando a modo local.');
  },

  init() {
    const config = this.getConfig();
    if (!config || !config.apiKey || config.apiKey === "TU_API_KEY" || config.apiKey === "") {
      this.isInitialized = false;
      console.log('ℹ️ Firebase sin credenciales configuradas. Usando modo de datos local.');
      return false;
    }

    try {
      if (typeof firebase === 'undefined') {
        console.warn('SDK de Firebase no disponible en esta sesión.');
        return false;
      }

      if (!firebase.apps.length) {
        firebase.initializeApp(config);
      } else {
        // App ya existente
      }
      this.db = firebase.firestore();
      this.isInitialized = true;
      console.log('🔥 Conectado exitosamente a Firebase Firestore en tiempo real.');
      return true;
    } catch (err) {
      console.error('Error al inicializar Firebase:', err.message);
      this.isInitialized = false;
      return false;
    }
  },

  // Sincronizar todos los productos de Firestore
  async getProducts() {
    if (!this.isInitialized) return null;
    try {
      const snapshot = await this.db.collection('products').get();
      if (snapshot.empty) return [];
      const list = [];
      snapshot.forEach(doc => {
        list.push({ id: doc.id, ...doc.data() });
      });
      return list;
    } catch (err) {
      console.error('Error leyendo productos de Firebase:', err);
      return null;
    }
  },

  // Escuchar cambios en tiempo real en la tienda
  listenToProducts(callback) {
    if (!this.isInitialized) return null;
    if (this._unsubscribeProducts) {
      this._unsubscribeProducts();
    }
    this._unsubscribeProducts = this.db.collection('products').onSnapshot(snapshot => {
      const list = [];
      snapshot.forEach(doc => {
        list.push({ id: doc.id, ...doc.data() });
      });
      callback(list);
    }, err => {
      console.error('Error en listener en tiempo real de Firebase:', err);
    });
    return this._unsubscribeProducts;
  },

  // Guardar un producto nuevo
  async createProduct(productData) {
    if (!this.isInitialized) return null;
    const docRef = this.db.collection('products').doc(productData.id || ('prod-' + Date.now()));
    await docRef.set({
      ...productData,
      id: docRef.id,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { ...productData, id: docRef.id };
  },

  // Actualizar un producto
  async updateProduct(id, productData) {
    if (!this.isInitialized) return null;
    await this.db.collection('products').doc(id).set({
      ...productData,
      id: id,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    return { ...productData, id };
  },

  // Eliminar un producto
  async deleteProduct(id) {
    if (!this.isInitialized) return false;
    await this.db.collection('products').doc(id).delete();
    return true;
  },

  // Registrar un pedido
  async createOrder(orderData) {
    if (!this.isInitialized) return null;
    const docRef = this.db.collection('orders').doc(orderData.id || ('ORD-' + Date.now().toString().slice(-4)));
    await docRef.set({
      ...orderData,
      id: docRef.id,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { ...orderData, id: docRef.id };
  },

  // Obtener pedidos
  async getOrders() {
    if (!this.isInitialized) return null;
    try {
      const snapshot = await this.db.collection('orders').orderBy('date', 'desc').get();
      const list = [];
      snapshot.forEach(doc => {
        list.push({ id: doc.id, ...doc.data() });
      });
      return list;
    } catch (err) {
      const snapshot = await this.db.collection('orders').get();
      const list = [];
      snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      return list;
    }
  },

  // Actualizar estado de orden
  async updateOrderStatus(id, status) {
    if (!this.isInitialized) return false;
    await this.db.collection('orders').doc(id).update({
      status: status,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return true;
  },

  // Configuración de la tienda
  async getSettings() {
    if (!this.isInitialized) return null;
    try {
      const doc = await this.db.collection('settings').doc('store_settings').get();
      if (doc.exists) {
        return doc.data();
      }
      return null;
    } catch (err) {
      console.error('Error leyendo settings de Firebase:', err);
      return null;
    }
  },

  async updateSettings(settings) {
    if (!this.isInitialized) return null;
    await this.db.collection('settings').doc('store_settings').set(settings, { merge: true });
    return settings;
  },

  // Distribuidores mayoristas
  async submitDistributor(distributorData) {
    if (!this.isInitialized) return null;
    const docRef = this.db.collection('distributors').doc(distributorData.id || ('DIST-' + Date.now().toString().slice(-4)));
    const payload = {
      ...distributorData,
      id: docRef.id,
      date: new Date().toISOString(),
      status: 'Nuevo'
    };
    await docRef.set(payload);
    return payload;
  },

  async getDistributors() {
    if (!this.isInitialized) return null;
    try {
      const snapshot = await this.db.collection('distributors').get();
      const list = [];
      snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      return list;
    } catch (err) {
      return [];
    }
  },

  // Subir todo el catálogo inicial a Firebase con 1 solo clic
  async seedInitialCatalog(products, settings) {
    if (!this.isInitialized) throw new Error('Firebase no está conectado aún');
    const batch = this.db.batch();

    products.forEach(p => {
      const ref = this.db.collection('products').doc(p.id);
      batch.set(ref, p);
    });

    if (settings) {
      const setRef = this.db.collection('settings').doc('store_settings');
      batch.set(setRef, settings);
    }

    await batch.commit();
    return true;
  }
};

window.FirebaseService = FirebaseService;
