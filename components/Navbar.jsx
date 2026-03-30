'use client'
import { useEffect, useState } from 'react'
import FreshaButton from './FreshaButton'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-14 py-6 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(42,33,24,0.1)]'
          : ''
      }`}
    >
      <a href="#" className="flex flex-col gap-0.5 no-underline">
        <span className="font-serif text-[17px] text-ink tracking-wide">Nombre de la peluqueria</span>
        <span className="text-[9px] tracking-[.22em] uppercase text-sage">Subtitulo/Diferencial/Eslogan</span>
      </a>

      <ul className="hidden md:flex gap-9 list-none">
        {['Nosotras', 'Servicios', 'Opiniones', 'Contacto'].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="text-[11px] tracking-[.16em] uppercase text-earth-light no-underline hover:text-ink transition-colors"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <FreshaButton className="text-[11px] tracking-[.14em] uppercase bg-sage text-white px-6 py-2.5 rounded-full no-underline hover:bg-earth transition-colors">
        Pedir cita
      </FreshaButton>
    </nav>
  )
}
