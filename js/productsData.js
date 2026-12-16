// Catalogo y Datos Iniciales para Wawitas Moda Infantil
window.DEFAULT_STORE_DATA = {
  settings: {
    storeName: "Wawitas Moda Infantil",
    slogan: "Pequeños estilos, grandes sonrisas",
    whatsappNumber: "51905671852",
    whatsappDisplay: "+51 905 671 852",
    email: "contacto@wawitasmodainfantil.pe",
    address: "Gamarra Moda Plaza & Showroom San Miguel, Lima, Perú",
    freeShippingThreshold: 120,
    shippingCostLima: 10,
    shippingCostProvincia: 18,
    topBannerText: "✨ ¡NUEVA COLECCIÓN PRIMAVERA-VERANO! | Envíos a todo el Perú | Precios por Mayor desde 6 unidades ✨",
    yapeNumber: "905 671 852",
    yapeHolder: "Wawitas Moda Infantil S.A.C.",
    plinNumber: "905 671 852",
    plinHolder: "Wawitas Moda Infantil S.A.C.",
    bcpAccount: "193-98234821-0-45",
    bcpCCI: "002-193-0098234821045-12",
    bbvaAccount: "0011-0345-0200874512",
    bbvaCCI: "011-345-000200874512-89",
    adminPassword: "wawitas2026"
  },
  products: [
    {
      id: "prod-1",
      sku: "WAW-VES-001",
      name: "Vestido Floral Primavera en Algodón Pima",
      category: "Vestidos y faldas",
      gender: "Niña",
      ageRange: "2 a 6 años",
      price: 45.00,
      promoPrice: 38.00,
      wholesalePrice: 26.00,
      stock: 24,
      badge: "Más Vendido",
      isFeatured: true,
      isNew: false,
      isSale: true,
      sizes: ["2", "4", "6", "8"],
      colors: [
        { name: "Rosa Pastel", hex: "#F472B6" },
        { name: "Celeste Cielo", hex: "#7DD3FC" },
        { name: "Blanco Hueso", hex: "#F8FAFC" }
      ],
      material: "100% Algodón Pima Peruano de 50/1, ultra suave, fresco y no decolora.",
      care: "Lavar a mano o en ciclo delicado con agua fría. No usar lejía. Planchar a temperatura media.",
      image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Hermoso vestido de corte evasé con delicado estampado floral primaveral. Elaborado en nuestro exclusivo algodón pima peruano que garantiza máxima frescura y suavidad para la piel delicada de las niñas."
    },
    {
      id: "prod-2",
      sku: "WAW-CON-002",
      name: "Conjunto Jogger Osito Cariñoso Unisex",
      category: "Conjuntos infantiles",
      gender: "Unisex",
      ageRange: "0 a 24 meses",
      price: 42.00,
      promoPrice: 35.00,
      wholesalePrice: 24.00,
      stock: 35,
      badge: "Novedad",
      isFeatured: true,
      isNew: true,
      isSale: true,
      sizes: ["0-3M", "3-6M", "6-12M", "2T"],
      colors: [
        { name: "Celeste Bebé", hex: "#3EB9E6" },
        { name: "Amarillo Suave", hex: "#FED13B" },
        { name: "Gris Melange", hex: "#CBD5E1" }
      ],
      material: "Algodón Tanguis peinado de tacto afelpado ligero, hipoalergénico y transpirable.",
      care: "Lavar con colores similares, usar detergente suave para bebés, no estrujar.",
      image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Set de 2 piezas (polera con capucha y orejitas 3D + jogger a juego). Cómodo, elástico y perfecto para el día a día y los primeros pasitos."
    },
    {
      id: "prod-3",
      sku: "WAW-POL-003",
      name: "Polo Piqué Elegante Estilo Club Niño",
      category: "Polos y camisetas",
      gender: "Niño",
      ageRange: "2 a 6 años",
      price: 35.00,
      promoPrice: null,
      wholesalePrice: 20.00,
      stock: 40,
      badge: "Popular",
      isFeatured: true,
      isNew: false,
      isSale: false,
      sizes: ["4", "6", "8", "10", "12"],
      colors: [
        { name: "Azul Marino", hex: "#1E2D4A" },
        { name: "Celeste Pastel", hex: "#3EB9E6" },
        { name: "Blanco Puro", hex: "#FFFFFF" }
      ],
      material: "Piqué 100% Algodón Peruano de doble torsión, cuello tejido indeformable.",
      care: "Lavado a máquina regular, secar a la sombra para mantener el brillo del color.",
      image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1471286174890-9c112ffca56a?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Polo clásico cuello piqué con botones en nácar y bordado discreto en el pecho. Versátil y elegante, ideal tanto para fiestas infantiles como paseos casuales."
    },
    {
      id: "prod-4",
      sku: "WAW-CAS-004",
      name: "Casaca Acolchada Térmica con Capucha Orejitas",
      category: "Casacas y poleras",
      gender: "Unisex",
      ageRange: "2 a 6 años",
      price: 68.00,
      promoPrice: 58.00,
      wholesalePrice: 42.00,
      stock: 18,
      badge: "Temporada",
      isFeatured: true,
      isNew: true,
      isSale: true,
      sizes: ["2", "4", "6", "8"],
      colors: [
        { name: "Palo Rosa", hex: "#F472B6" },
        { name: "Celeste Glaciar", hex: "#3EB9E6" },
        { name: "Amarillo Mostaza", hex: "#FED13B" }
      ],
      material: "Exterior impermeable corta-viento y forro interior de micropolar térmico ultrasuave.",
      care: "Lavado en ciclo suave, no centrifugar en exceso, secar colgado.",
      image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Casaca abrigadora liviana con acolchado romboidal térmico. Protege del viento y la llovizna sin quitarle comodidad a los más pequeños."
    },
    {
      id: "prod-5",
      sku: "WAW-JEA-005",
      name: "Jean Clásico Confort Stretch Pretina Elástica",
      category: "Jeans infantiles",
      gender: "Niño",
      ageRange: "2 a 6 años",
      price: 49.00,
      promoPrice: null,
      wholesalePrice: 32.00,
      stock: 28,
      badge: "Básico",
      isFeatured: false,
      isNew: false,
      isSale: false,
      sizes: ["4", "6", "8", "10", "12"],
      colors: [
        { name: "Azul Índigo", hex: "#1E3A8A" },
        { name: "Celeste Stone", hex: "#60A5FA" }
      ],
      material: "Denim stretch 98% algodón, 2% elastano con suavizado enzimático.",
      care: "Lavar al revés para prolongar el color del denim. No secar bajo sol directo.",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Pantalón jean diseñado especialmente para niños con pretina ajustable con elástico interior. No aprieta la pancita y permite total libertad de movimiento."
    },
    {
      id: "prod-6",
      sku: "WAW-JOG-006",
      name: "Jogger French Terry Reactivo Algodón 100%",
      category: "Pantalones y joggers",
      gender: "Unisex",
      ageRange: "2 a 6 años",
      price: 36.00,
      promoPrice: 30.00,
      wholesalePrice: 21.00,
      stock: 45,
      badge: "Oferta",
      isFeatured: true,
      isNew: false,
      isSale: true,
      sizes: ["2", "4", "6", "8", "10"],
      colors: [
        { name: "Plomo Melange", hex: "#94A3B8" },
        { name: "Palo Rosa", hex: "#F472B6" },
        { name: "Verde Menta", hex: "#8EC339" },
        { name: "Azul Marino", hex: "#1E2D4A" }
      ],
      material: "French Terry reactivo que no destiñe ni encoge, 100% algodón nacional.",
      care: "Lavar a máquina en temperatura normal, planchado fácil.",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Pantalón jogger cómodo con bolsillos laterales, puños elásticos y cordón regulable en cintura. Máxima durabilidad para el colegio, juegos y casa."
    },
    {
      id: "prod-7",
      sku: "WAW-VES-007",
      name: "Vestido Princesa Volantes en Tul y Lino",
      category: "Vestidos y faldas",
      gender: "Niña",
      ageRange: "2 a 6 años",
      price: 58.00,
      promoPrice: 49.00,
      wholesalePrice: 36.00,
      stock: 16,
      badge: "Exclusivo",
      isFeatured: true,
      isNew: true,
      isSale: true,
      sizes: ["2", "4", "6", "8"],
      colors: [
        { name: "Rosa Princesa", hex: "#E344A5" },
        { name: "Blanco Marfil", hex: "#FDFCF7" },
        { name: "Amarillo Pastel", hex: "#FED13B" }
      ],
      material: "Cuerpo en lino con forro 100% algodón suave y falda de tul sedoso hipoalergénico.",
      care: "Lavado a mano con delicadeza. Secado en gancho a la sombra.",
      image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Diseño de ensueño para cumpleaños, sesiones fotográficas y ocasiones especiales. Forrado completamente en algodón para evitar picazón o irritaciones."
    },
    {
      id: "prod-8",
      sku: "WAW-POL-008",
      name: "Polo Básico Premium Algodón Pima Peinado",
      category: "Polos y camisetas",
      gender: "Unisex",
      ageRange: "7 a 14 años",
      price: 25.00,
      promoPrice: null,
      wholesalePrice: 14.00,
      stock: 60,
      badge: "Mayorista",
      isFeatured: false,
      isNew: false,
      isSale: false,
      sizes: ["4", "6", "8", "10", "12", "14"],
      colors: [
        { name: "Blanco Nieve", hex: "#FFFFFF" },
        { name: "Celeste Wawitas", hex: "#3EB9E6" },
        { name: "Rosa Coral", hex: "#F15A5A" },
        { name: "Verde Lima", hex: "#8EC339" }
      ],
      material: "100% Algodón Pima Peinado 30/1, cuello rib con refuerzo de hombro a hombro.",
      care: "Apto para lavadora y secadora a temperatura baja.",
      image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80"
      ],
      description: "La prenda infaltable para el día a día. Algodón puro de alta resistencia, no encoge y mantiene su forma tras múltiples lavados."
    },
    {
      id: "prod-9",
      sku: "WAW-CON-009",
      name: "Conjunto 3 Piezas Dino Aventura",
      category: "Conjuntos infantiles",
      gender: "Niño",
      ageRange: "2 a 6 años",
      price: 65.00,
      promoPrice: 54.00,
      wholesalePrice: 38.00,
      stock: 20,
      badge: "Pack 3 en 1",
      isFeatured: true,
      isNew: true,
      isSale: true,
      sizes: ["2", "4", "6", "8"],
      colors: [
        { name: "Verde Militar", hex: "#8EC339" },
        { name: "Azul Marino", hex: "#1E2D4A" }
      ],
      material: "Polo algodón + casaca polera con cierre + jogger coordinado.",
      care: "Lavar con cremallera cerrada, ciclo normal.",
      image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Un conjunto completo listo para lucir. Incluye polo de manga corta, polera con capucha estampada y pantalón jogger térmico."
    },
    {
      id: "prod-10",
      sku: "WAW-BEB-010",
      name: "Pack 3 Bodys Algodón Hipoalergénico Bebé",
      category: "Ofertas",
      gender: "Unisex",
      ageRange: "0 a 24 meses",
      price: 48.00,
      promoPrice: 36.00,
      wholesalePrice: 24.00,
      stock: 50,
      badge: "Oferta -25%",
      isFeatured: true,
      isNew: false,
      isSale: true,
      sizes: ["0-3M", "3-6M", "6-12M"],
      colors: [
        { name: "Pack Surtido Pastel", hex: "#7DD3FC" },
        { name: "Pack Rosado y Crema", hex: "#F472B6" }
      ],
      material: "100% Algodón Pima Interlock hipoalergénico con broches sin níquel.",
      care: "Lavado con jabón neutro, secado al aire.",
      image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Set de tres enterizos de algodón pima ultra suave. Cuello americano expansible para vestir al bebé con facilidad y broches inferiores reforzados."
    },
    {
      id: "prod-11",
      sku: "WAW-POL-011",
      name: "Polera Hoodie Oversize con Bolsillo Canguro",
      category: "Casacas y poleras",
      gender: "Unisex",
      ageRange: "7 a 14 años",
      price: 45.00,
      promoPrice: null,
      wholesalePrice: 28.00,
      stock: 25,
      badge: "Tendencia",
      isFeatured: false,
      isNew: true,
      isSale: false,
      sizes: ["6", "8", "10", "12", "14"],
      colors: [
        { name: "Lila Pastel", hex: "#E344A5" },
        { name: "Celeste Vintage", hex: "#3EB9E6" },
        { name: "Amarillo Pastel", hex: "#FED13B" }
      ],
      material: "Franela reactiva 100% algodón perchado interior, súper cálido.",
      care: "Lavar al revés, no aplicar plancha directa sobre el estampado.",
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Polera estilo urbano con bolsillo canguro y capucha forrada. Estilo moderno y abrigo garantizado para las tardes frescas."
    },
    {
      id: "prod-12",
      sku: "WAW-TEM-012",
      name: "Pijama Algodón Pima Estrellitas Brillantes",
      category: "Ropa de temporada",
      gender: "Unisex",
      ageRange: "2 a 6 años",
      price: 42.00,
      promoPrice: 36.00,
      wholesalePrice: 25.00,
      stock: 30,
      badge: "Sueños Felices",
      isFeatured: false,
      isNew: true,
      isSale: true,
      sizes: ["2", "4", "6", "8", "10"],
      colors: [
        { name: "Celeste Nocturno", hex: "#3EB9E6" },
        { name: "Rosa Nube", hex: "#F472B6" }
      ],
      material: "100% Algodón Pima de tacto sedoso, tintas ecológicas no tóxicas.",
      care: "Lavado a máquina en agua fría.",
      image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Pijama de dos piezas (polo manga larga + pantalón con puño). Brinda el descanso más cómodo y fresco durante toda la noche."
    }
  ],
  orders: [
    {
      id: "ORD-1001",
      date: "2026-11-10T14:30:00",
      customerName: "Claudia Mendoza",
      phone: "987123456",
      city: "Miraflores, Lima",
      address: "Av. Larco 743 Dpto 402",
      paymentMethod: "Yape",
      subtotal: 111.00,
      shipping: 10.00,
      total: 121.00,
      status: "Pago Verificado",
      notes: "Cliente envió comprobante por WhatsApp",
      items: [
        {
          name: "Vestido Floral Primavera en Algodón Pima",
          size: "4",
          color: "Rosa Pastel",
          quantity: 1,
          price: 38.00
        },
        {
          name: "Conjunto Jogger Osito Cariñoso Unisex",
          size: "2T",
          color: "Celeste Bebé",
          quantity: 1,
          price: 35.00
        },
        {
          name: "Polo Piqué Elegante Estilo Club Niño",
          size: "6",
          color: "Azul Marino",
          quantity: 1,
          price: 38.00
        }
      ]
    },
    {
      id: "ORD-1002",
      date: "2026-11-10T16:15:00",
      customerName: "Rocío Salazar (Mayorista)",
      phone: "974551230",
      city: "Arequipa (Agencia Shalom)",
      address: "Entrega en Agencia Shalom Arequipa Centro",
      paymentMethod: "Transferencia BCP",
      subtotal: 312.00,
      shipping: 18.00,
      total: 330.00,
      status: "En Preparación",
      notes: "Pedido por docena surtida con boleta electrónica",
      items: [
        {
          name: "Polo Básico Premium Algodón Pima Peinado",
          size: "6",
          color: "Blanco Nieve",
          quantity: 6,
          price: 14.00
        },
        {
          name: "Vestido Floral Primavera en Algodón Pima",
          size: "4",
          color: "Rosa Pastel",
          quantity: 6,
          price: 26.00
        },
        {
          name: "Conjunto Jogger Osito Cariñoso Unisex",
          size: "6-12M",
          color: "Amarillo Suave",
          quantity: 3,
          price: 24.00
        }
      ]
    }
  ],
  distributors: [
    {
      id: "DIST-501",
      businessName: "Boutique Pequeñitos Chic",
      contactName: "Valeria Huamán",
      phone: "956123987",
      email: "pequenitoschic@gmail.com",
      city: "Trujillo, La Libertad",
      businessType: "Tienda física y redes sociales",
      initialInvestment: "S/ 1,500 - S/ 3,000",
      date: "2026-11-09T18:20:00",
      status: "Contactado"
    }
  ]
};
