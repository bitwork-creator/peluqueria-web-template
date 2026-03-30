import FreshaButton from './FreshaButton'

export default function Hero() {
  return (
    <section className="min-h-screen px-14 flex items-center relative overflow-hidden pt-24">
      {/* Organic blob background */}
      <div className="absolute right-[8vw] top-1/2 -translate-y-1/2 w-[44vw] max-w-[680px] aspect-square bg-gradient-radial from-sage-pale via-parchment to-transparent animate-morph pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 max-w-[600px]">
        {/* Eyebrow */}
        <div className="animate-fadeUp-1 flex items-center gap-3 text-[11px] tracking-[.2em] uppercase text-sage mb-9">
          <span className="w-5 h-px bg-sage-light" />
          Peluquería · València
          <span className="w-1 h-1 rounded-full bg-sage" />
        </div>

        {/* Headline */}
        <h1 className="animate-fadeUp-2 font-serif text-[clamp(48px,6vw,86px)] font-normal leading-[1.06] tracking-tight mb-7">
          Tu cabello,<br />
          <em className="italic text-sage">cuidado</em> desde<br />
          <span className="text-earth-light">adentro</span>
        </h1>

        {/* Description */}
        <p className="animate-fadeUp-3 text-[16px] text-earth-light leading-[1.8] max-w-[440px] mb-12">
          Tratamientos capilares orgánicos y veganos. Sin químicos agresivos, sin subproductos animales. Solo el respeto que tu cabello merece.
        </p>

        {/* CTAs — Fresha integrated in hero */}
        <div className="animate-fadeUp-4 flex items-center gap-6">
          <FreshaButton className="inline-flex items-center gap-2.5 bg-ink text-white text-[12px] tracking-[.14em] uppercase px-8 py-4 rounded-full no-underline hover:bg-earth transition-all group">
            Pedir cita
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </FreshaButton>
          <a
            href="#servicios"
            className="text-[12px] tracking-[.14em] uppercase text-earth-light no-underline border-b border-[rgba(42,33,24,.1)] pb-0.5 hover:text-ink hover:border-ink transition-colors"
          >
            Ver servicios
          </a>
        </div>

        {/* Trust badges */}
        <div className="animate-fadeUp-5 flex flex-wrap gap-4 mt-16">
          {[
            { icon: '🌿', text: '100% Vegana' },
            { icon: '⭐', text: '5.0 · Top Rated 2025' },
            { icon: '📍', text: 'Sant Marcelí, 8 · València' },
          ].map((b) => (
            <div
              key={b.text}
              className="flex items-center gap-2.5 px-4 py-2.5 bg-parchment rounded-full border border-[rgba(42,33,24,.1)]"
            >
              <span className="text-base">{b.icon}</span>
              <span className="text-[11px] tracking-[.08em] text-earth">{b.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating photo frames — replace src with real photos */}
      <div className="hidden lg:block absolute right-[6vw] top-1/2 -translate-y-1/2 w-[38vw] max-w-[560px] h-[70vh]">
        <div className="absolute w-[52%] top-0 right-[20%] rounded-[200px] overflow-hidden border-[6px] border-white shadow-[0_24px_60px_rgba(42,33,24,.12)] aspect-[3/4] bg-sage-pale animate-float1">
          {/* <Image src="/photos/photo1.jpg" alt="Trabajo de coloración" fill className="object-cover" /> */}
          <div className="w-full h-full flex items-center justify-center font-serif italic text-mist text-sm text-center p-8">
            Añade foto aquí
          </div>
        </div>
        <div className="absolute w-[40%] bottom-[4%] left-0 rounded-[200px] overflow-hidden border-[6px] border-white shadow-[0_24px_60px_rgba(42,33,24,.12)] aspect-[3/4] bg-sage-pale animate-float2">
          <div className="w-full h-full flex items-center justify-center font-serif italic text-mist text-sm text-center p-8">
            Antes &amp; después
          </div>
        </div>
        <div className="absolute w-[36%] bottom-[12%] right-0 rounded-full overflow-hidden border-[6px] border-white shadow-[0_24px_60px_rgba(42,33,24,.12)] aspect-square bg-sage-pale animate-float3">
          <div className="w-full h-full flex items-center justify-center font-serif italic text-mist text-sm text-center p-6">
            Detalle
          </div>
        </div>
      </div>
    </section>
  )
}
