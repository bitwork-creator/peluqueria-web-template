import FreshaButton from './FreshaButton'
import { SectionTag } from './Sections'

export default function Booking() {
  return (
    <section id="contacto" className="px-14 py-40 grid grid-cols-1 md:grid-cols-2 gap-24 items-center border-b border-[rgba(42,33,24,.1)]">

      {/* Left — options */}
      <div>
        <SectionTag>Reservar cita</SectionTag>
        <h2 className="reveal font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.12] mb-5">
          ¿Lista para<br />cuidar tu <em className="italic text-sage">cabello</em>?
        </h2>
        <p className="reveal text-[15px] text-earth-light leading-[1.85] mb-12">
          Elige cómo quieres contactarme. Te respondo lo antes posible y acordamos el día y la hora que mejor te vaya.
        </p>

        <div className="reveal flex flex-col gap-4">
          {/*
           * ── FRESHA BOOKING ─────────────────────────────────────────────
           * Este botón abre el widget de Fresha como overlay.
           * Asegúrate de haber configurado FRESHA_SLUG en FreshaButton.jsx
           * ───────────────────────────────────────────────────────────────
           */}
          <FreshaButton className="flex items-center gap-5 px-6 py-5 bg-parchment rounded-2xl border border-[rgba(42,33,24,.08)] no-underline hover:bg-sage-pale hover:translate-x-1.5 transition-all group">
            <span className="text-2xl">📅</span>
            <span className="flex flex-col gap-0.5 flex-1">
              <span className="text-sm font-medium text-ink tracking-wide">Reserva online</span>
              <span className="text-xs text-earth-light">Elige tu horario en Fresha</span>
            </span>
            <span className="text-earth-light group-hover:translate-x-1 transition-transform">→</span>
          </FreshaButton>

          <a href="https://wa.me/34000000000" className="flex items-center gap-5 px-6 py-5 bg-parchment rounded-2xl border border-[rgba(42,33,24,.08)] no-underline hover:bg-sage-pale hover:translate-x-1.5 transition-all group">
            <span className="text-2xl">💬</span>
            <span className="flex flex-col gap-0.5 flex-1">
              <span className="text-sm font-medium text-ink tracking-wide">WhatsApp</span>
              <span className="text-xs text-earth-light">La forma más rápida</span>
            </span>
            <span className="text-earth-light group-hover:translate-x-1 transition-transform">→</span>
          </a>

          <a href="tel:34000000000" className="flex items-center gap-5 px-6 py-5 bg-parchment rounded-2xl border border-[rgba(42,33,24,.08)] no-underline hover:bg-sage-pale hover:translate-x-1.5 transition-all group">
            <span className="text-2xl">📞</span>
            <span className="flex flex-col gap-0.5 flex-1">
              <span className="text-sm font-medium text-ink tracking-wide">Llamar</span>
              <span className="text-xs text-earth-light">Cita en un minuto</span>
            </span>
            <span className="text-earth-light group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* Right — info card */}
      <div className="reveal bg-sage rounded-[32px] p-16 flex flex-col gap-10">
        <p className="font-serif text-[28px] italic text-white leading-[1.4]">
          "Atiendo cada cabello como si fuera el mío."
        </p>

        <div className="h-px bg-white/15" />

        <div className="flex flex-col gap-3">
          {[
            { icon:'📍', text:'Dirección - València' },
            { icon:'🕐', text:'Horario: consultar disponibilidad' },
            { icon:'🅿️', text:'Aparcamiento disponible en la zona' },
            { icon:'♿', text:'Acceso adaptado' },
          ].map(r => (
            <div key={r.text} className="flex items-center gap-3 text-white/75 text-[13px]">
              <span>{r.icon}</span>
              <span>{r.text}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-4">
          <span className="text-2xl">🏆</span>
          <span className="text-[13px] text-white/90 leading-[1.5]">
            Top Rated Treatwell 2025<br />
            5.0 estrellas · 26 reseñas Google
          </span>
        </div>
      </div>
    </section>
  )
}
