# Peluqueria Web Template

Web en Next.js 14 + Tailwind CSS con integración de Fresha.

---

## 🚀 Poner en marcha (local)

```bash
npm install
npm run dev
# Abre http://localhost:3000
```

---

## 📅 Configurar Fresha

1. Entra en tu cuenta de **Fresha Business**
2. Ve a **Configuración → Reservas online → Widget de reservas**
3. Copia tu slug (la parte final de la URL, tipo `peluqueria-web-template`)
4. Abre `components/FreshaButton.jsx` y reemplaza:

```js
const FRESHA_SLUG = 'YOUR_FRESHA_SLUG'  // ← pon aquí tu slug real
```

El botón de reserva en el **hero** y en la **sección de contacto** abrirán el widget automáticamente.

---

## 🖼 Añadir fotos reales

Pon tus fotos en la carpeta `/public/photos/` y en `components/Hero.jsx` y `components/Sections.jsx` descomenta las líneas con `<Image>` y comenta los placeholders.

---

## 📁 Estructura

```
peluqueria-web-template/
├── app/
│   ├── layout.jsx      ← metadata SEO + script Fresha
│   ├── page.jsx        ← página principal
│   └── globals.css     ← animaciones y estilos base
├── components/
│   ├── FreshaButton.jsx ← botón de reserva (configura FRESHA_SLUG aquí)
│   ├── Navbar.jsx
│   ├── Hero.jsx         ← Fresha integrado aquí
│   ├── Strip.jsx
│   ├── Sections.jsx     ← About, Services, Testimonials
│   ├── Booking.jsx      ← Fresha integrado aquí
│   ├── Footer.jsx
│   └── useScrollReveal.js
├── public/
│   └── photos/          ← pon aquí tus fotos
└── tailwind.config.js
```

---

## 📞 Datos a actualizar

- Teléfono en `Booking.jsx`, `Footer.jsx` y `Navbar.jsx`
- Email en `Footer.jsx`
- Instagram en `Footer.jsx`
- Fresha slug en `FreshaButton.jsx`
