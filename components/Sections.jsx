// ── Reusable section label ──────────────────────────────────────────────────
export function SectionTag({ children }) {
  return (
    <div className="reveal flex items-center gap-3.5 text-[11px] tracking-[.2em] uppercase text-sage mb-7">
      <span className="w-6 h-px bg-sage-light" />
      {children}
    </div>
  )
}

// ── Services ─────────────────────────────────────────────────────────────────
const SERVICES = [
  { num:'01', icon:'✨', name:'Babylight',           tag:'Color',       desc:'Mechas ultrafinas que imitan la luz natural. El efecto más luminoso para tu color.' },
  { num:'02', icon:'🌊', name:'Alisado Orgánico',    tag:'Tratamiento', desc:'Sin formaldehído, sin olor agresivo. Resultado duradero de 4 a 6 meses con fórmula vegana.' },
  { num:'03', icon:'🌀', name:'Método Rizos',        tag:'Forma',       desc:'Definición y cuidado para el cabello ondulado y rizado. Protocolo específico por tipo de rizo.' },
  { num:'04', icon:'🎨', name:'Matices & Color',     tag:'Color',       desc:'Coloración orgánica en tonos vibrantes. Sin amoníaco ni ingredientes de origen animal.' },
  { num:'05', icon:'💐', name:'Peinados de Invitada',tag:'Estilismo',   desc:'Bodas, comuniones y eventos. Recogidos y ondas que aguantan todo el día.' },
  { num:'06', icon:'🌿', name:'Tratamientos SOS',    tag:'Tratamiento', desc:'Hidratación profunda, keratina vegetal y reconstrucción para cabellos dañados o teñidos.' },
]

export function Services() {
  return (
    <section id="servicios" className="px-14 py-36 bg-parchment">
      <div className="flex justify-between items-end mb-20 reveal">
        <div>
          <SectionTag>Servicios</SectionTag>
          <h2 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.12]">
            Lo que hacemos<br /><em className="italic text-sage">bien</em>
          </h2>
        </div>
        <p className="hidden md:block max-w-xs text-sm text-earth-light leading-[1.8] text-right">
          Cada servicio está pensado para cuidar tu cabello con los mejores productos orgánicos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SERVICES.map((s, i) => (
          <div
            key={s.num}
            className={`reveal ${i % 3 === 1 ? 'reveal-d1' : i % 3 === 2 ? 'reveal-d2' : ''} bg-white rounded-3xl p-10 border border-[rgba(42,33,24,.08)] hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(42,33,24,.08)] transition-all cursor-default`}
          >
            <span className="text-3xl mb-6 block">{s.icon}</span>
            <div className="font-serif text-xl font-normal mb-3 leading-snug">{s.name}</div>
            <p className="text-[13px] text-earth-light leading-[1.8] mb-6">{s.desc}</p>
            <span className="text-[10px] tracking-[.14em] uppercase text-sage bg-sage-pale px-3 py-1.5 rounded-full">
              {s.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── Testimonials ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { name:'Vera',             sub:'Color orgánico · hace 3 semanas',   text:'La mejor peluquera en Valencia. Muy profesional, me ha encantado el color orgánico. ¡RECOMIENDO!' },
  { name:'María L.',         sub:'Tratamiento SOS · hace 1 mes',      text:'Fui con el pelo muy dañado y salí con un cabello completamente transformado. Se nota que ama lo que hace.' },
  { name:'Claudia R.',       sub:'Alisado orgánico · hace 2 meses',   text:'El alisado orgánico es lo mejor que le ha pasado a mi pelo. Sin olor, sin quemazón, duración increíble.' },
]

export function Testimonials() {
  return (
    <section id="opiniones" className="px-14 py-36 bg-parchment">
      <div className="text-center mb-20">
        <SectionTag>Opiniones</SectionTag>
        <h2 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.12] reveal">
          Lo que dicen<br /><em className="italic text-sage">nuestras clientas</em>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={t.name}
            className={`reveal ${i === 1 ? 'reveal-d1' : i === 2 ? 'reveal-d2' : ''} bg-white rounded-3xl p-10 border border-[rgba(42,33,24,.08)] flex flex-col gap-6`}
          >
            <div className="flex gap-1 text-sage text-sm">{'★★★★★'}</div>
            <p className="font-serif text-[17px] italic leading-[1.65] text-ink flex-1">"{t.text}"</p>
            <div className="pt-5 border-t border-[rgba(42,33,24,.08)]">
              <div className="text-[13px] font-medium tracking-wide text-ink">{t.name}</div>
              <div className="text-[12px] text-earth-light">{t.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── About ─────────────────────────────────────────────────────────────────────
export function About() {
  return (
    <section id="nosotras" className="px-14 py-36 grid grid-cols-1 md:grid-cols-2 gap-24 items-center border-b border-[rgba(42,33,24,.1)]">
      {/* Visual */}
      <div className="reveal relative">
        <div className="relative bg-sage-pale rounded-[28px] aspect-[4/5] flex items-center justify-center overflow-hidden">
          {/* <Image src="/photos/salon.jpg" alt="Salón" fill className="object-cover" /> */}
          <p className="font-serif italic text-mist text-sm text-center px-10">Foto del salón aquí</p>
          {/* Badge */}
          <div className="absolute -bottom-5 -right-5 bg-white rounded-[20px] p-5 shadow-[0_16px_40px_rgba(42,33,24,.1)] border border-[rgba(42,33,24,.08)]">
            <div className="font-serif text-4xl text-sage leading-none">5.0</div>
            <div className="text-[11px] tracking-[.1em] uppercase text-earth-light mt-1">Google · 26 reseñas</div>
          </div>
        </div>
      </div>

      {/* Text */}
      <div>
        <SectionTag>Nuestra filosofía</SectionTag>
        <h2 className="reveal font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.12] mb-7">
          Vegana, orgánica<br />y <em className="italic text-sage">cercana</em>
        </h2>
        <p className="reveal text-[15px] text-earth-light leading-[1.85] mb-5">
          Atiendo tus necesidades capilares desde el respeto, el mimo y la cercanía. Sin productos de origen animal ni químicos que dañen tu cabello o el planeta.
        </p>
        <p className="reveal text-[15px] text-earth-light leading-[1.85]">
          Cada persona tiene un cabello único. Por eso ofrezco tratamientos específicos adaptados a tu tipo de pelo y tu historia capilar.
        </p>
        <div className="reveal mt-9 flex flex-col border-t border-[rgba(42,33,24,.1)]">
          {['Productos 100% veganos y ecológicos','Sin sulfatos, sin parabenos, sin crueldad','Diagnóstico capilar personalizado','Top Rated Treatwell 2025'].map(v => (
            <div key={v} className="flex items-center gap-4 py-3.5 border-b border-[rgba(42,33,24,.1)]">
              <span className="w-2 h-2 rounded-full bg-sage-light flex-shrink-0" />
              <span className="text-sm text-earth">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
