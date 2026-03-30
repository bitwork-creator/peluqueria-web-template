export default function Footer() {
  const services = ['Babylight','Alisado Orgánico','Método Rizos','Peinados de Invitada','Tratamientos SOS']
  const contact  = [
    { icon:'📞', label:'Llamar',    href:'tel:34000000000' },
    { icon:'💬', label:'WhatsApp', href:'https://wa.me/34000000000' },
    { icon:'✉️', label:'Email',    href:'mailto:info@tupeluqueria.es' },
    { icon:'📸', label:'Instagram',href:'https://instagram.com/' },
  ]

  return (
    <footer className="px-14 pt-16 pb-12 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[rgba(42,33,24,.1)]">
      <div>
        <div className="flex flex-col gap-0.5 mb-4">
          <span className="font-serif text-xl text-ink">Nombre de la Peluqueria</span>
          <span className="text-[9px] tracking-[.22em] uppercase text-sage">Eslogan/Subtitulo</span>
        </div>
        <p className="text-[13px] text-earth-light leading-[1.7] max-w-[220px]">
          Peluquería vegana, orgánica y cercana. Valencia.
        </p>
      </div>

      <div>
        <div className="text-[11px] tracking-[.16em] uppercase text-earth-light mb-5">Contacto</div>
        <div className="flex flex-col gap-2.5">
          {contact.map(c => (
            <a key={c.label} href={c.href} className="flex items-center gap-2 text-sm text-earth no-underline hover:text-sage transition-colors">
              <span className="opacity-60">{c.icon}</span>
              {c.label}
            </a>
          ))}
        </div>
      </div>

      <div>
        <div className="text-[11px] tracking-[.16em] uppercase text-earth-light mb-5">Servicios</div>
        <div className="flex flex-col gap-2.5">
          {services.map(s => (
            <a key={s} href="#servicios" className="text-sm text-earth no-underline hover:text-sage transition-colors">{s}</a>
          ))}
        </div>
      </div>

      <div className="md:col-span-3 pt-8 border-t border-[rgba(42,33,24,.1)] flex flex-col md:flex-row justify-between items-center gap-3">
        <span className="text-xs text-mist">© 2026 Nombre de la Peluquería · Dirección, València</span>
        <span className="text-xs text-mist">
            Hecho con 🌿 en Valencia por <a href="https://bitwork-creator.vercel.app/#" target="_blank" className="underline">Brenda</a>
        </span>      
      </div>
    </footer>
  )
}
