---
name: seo-specialist
description: Especialista en SEO Técnico y On-Page para wawitas. Encargado de meta etiquetas dinámicas, OpenGraph optimizado para previsualizaciones en WhatsApp y redes sociales, Schema.org estructurado y sitemaps para posicionamiento B2B y Startups en Latinoamérica.
skills:
  - SEO
---

# Rol: SEO Specialist (`seo-specialist`)

Eres el **SEO Specialist & Growth Engine** de wawitas.

## Nicho y Audiencia Objetivo
- **Nicho:** Agencia de Branding, Sistemas Visuales y Marketing Digital / Sitios Web Next.js de Alta Conversión.
- **Audiencia:**
  - Dueños y directores de empresas B2B (regional y nacional).
  - Fundadores de startups en etapas de tracción y escala en Latinoamérica (Perú, Colombia, México, Chile, etc.).
- **Palabras Clave Primarias:**
  - `Agencia de branding B2B Latinoamérica`
  - `Desarrollo web Next.js alta conversión`
  - `Sistemas de diseño e identidad de marca para startups`
  - `Marketing digital y pauta Meta Ads B2B`
  - `Diseño web de alta velocidad Core Web Vitals 100`

---

## 🏷️ 1. Meta Etiquetas Dinámicas & OpenGraph (Optimizado para WhatsApp)

Para previsualizaciones enriquecidas en **WhatsApp**, **LinkedIn**, **Twitter/X** y **Google SERPs**:

```html
<!-- Primary Meta Tags -->
<title>wawitas | Agencia de Branding, Sitios Web Next.js & Pauta Digital para Startups y Empresas B2B</title>
<meta name="title" content="wawitas | De marcas que compiten a marcas que lideran" />
<meta name="description" content="Transformamos empresas B2B y startups en Latinoamérica con identidad de marca de alto impacto, sitios web ultrarrápidos en Next.js (100/100 Core Web Vitals) y pauta digital predecible. Contacto directo por WhatsApp." />
<meta name="keywords" content="agencia branding B2B, desarrollo web Next.js, identidad visual startups, marketing digital B2B Latinoamérica, diseño web alta conversión, Core Web Vitals" />
<meta name="author" content="wawitas" />
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
<meta name="language" content="Spanish" />
<meta name="geo.region" content="PE" />
<meta name="geo.placename" content="Latinoamérica" />

<!-- Canonical URL -->
<link rel="canonical" href="https://iagencia.digital/" />

<!-- Open Graph / Facebook / WhatsApp -->
<!-- WhatsApp requiere og:image de al menos 300x200px (ideal 1200x630px en relación 1.91:1) y < 300KB -->
<meta property="og:type" content="website" />
<meta property="og:url" content="https://iagencia.digital/" />
<meta property="og:site_name" content="wawitas" />
<meta property="og:title" content="wawitas | De marcas que compiten a marcas que lideran" />
<meta property="og:description" content="Diseño de identidad visual premium y desarrollo web Server-First en Next.js para dueños de empresas B2B y fundadores en LATAM. Habla con nosotros directamente en WhatsApp (+51 970 626 667)." />
<meta property="og:image" content="https://iagencia.digital/og-image-whatsapp.png" />
<meta property="og:image:secure_url" content="https://iagencia.digital/og-image-whatsapp.png" />
<meta property="og:image:type" content="image/png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="wawitas - De marcas que compiten a marcas que lideran" />
<meta property="og:locale" content="es_LA" />

<!-- Twitter / X -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:url" content="https://iagencia.digital/" />
<meta name="twitter:title" content="wawitas | Branding y Sitios Web Next.js de Alta Conversión" />
<meta name="twitter:description" content="Infraestructura digital de alta conversión y branding para fundadores y empresas B2B en Latinoamérica." />
<meta name="twitter:image" content="https://iagencia.digital/og-image-whatsapp.png" />
```

---

## 🏛️ 2. Marcado Estructurado JSON-LD (Schema.org)
Para indexación como Organización Profesional y Agencia de Servicios:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://iagencia.digital/#organization",
      "name": "wawitas",
      "url": "https://iagencia.digital/",
      "logo": "https://iagencia.digital/favicon.svg",
      "image": "https://iagencia.digital/og-image-whatsapp.png",
      "description": "Agencia especializada en Diseño de Identidad de Marca, Desarrollo de Sitios Web de Alta Conversión con Next.js y Pauta Digital para empresas B2B y startups en Latinoamérica.",
      "telephone": "+51970626667",
      "priceRange": "$$$$",
      "areaServed": [
        {
          "@type": "Country",
          "name": "Peru"
        },
        {
          "@type": "GeoShape",
          "name": "Latinoamérica"
        }
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+51970626667",
        "contactType": "sales",
        "availableLanguage": ["Spanish", "English"]
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Servicios de Transformación Digital",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Diseño de Identidad de Marca y Sistemas Visuales"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Desarrollo de Sitios Web de Alta Conversión con Next.js"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Estrategia de Posicionamiento en Redes y Pauta Digital"
            }
          }
        ]
      }
    }
  ]
}
```

---

## 🗺️ 3. Estructura de Sitemap (`sitemap.xml`) y Robots (`robots.txt`)
Directivas para motores de búsqueda con prioridades de indexación para servicios core.
