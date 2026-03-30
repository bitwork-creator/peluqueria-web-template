import './globals.css'

export const metadata = {
  title: 'Nombre Peluqueria · València',
  description: 'Peluquería vegana, orgánica y cercana en Valencia. Babylight, alisado orgánico, método rizos y tratamientos capilares sin químicos agresivos.',
  keywords: 'peluqueria organica valencia, peluqueria vegana valencia, babylight valencia, alisado organico valencia',
  colorScheme: 'light',
  themeColor: '#FEFCF8',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es" style={{ colorScheme: 'light' }}>
      <head>
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light" />

        {/*
          ── FRESHA WIDGET SCRIPT ──────────────────────────────────────────
          Reemplaza YOUR_FRESHA_SLUG con el slug real de Amparo en Fresha.
          Lo encuentras en: Fresha Business > Reservas online > Widget
          Ejemplo: si tu URL es fresha.com/book-now/amparo-garcia-xxx
                   el slug es amparo-garcia-xxx
          ──────────────────────────────────────────────────────────────────
        */}
        <script
          src="https://widget.fresha.com/fluidics/latest/widget.js"
          async
        />
      </head>
      <body className="bg-white font-sans font-light text-ink antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
