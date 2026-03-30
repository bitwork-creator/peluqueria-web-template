const ITEMS = ['Babylight','Alisado Orgánico','Matices','Rizos','Color Orgánico','Tratamientos Capilares','Peinados de Invitada','Corte y Forma']

export default function Strip() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="bg-sage py-4 overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-ticker">
        {doubled.map((item, i) => (
          <span key={i} className="text-[11px] tracking-[.22em] uppercase text-white/75 px-10 inline-flex items-center gap-10 after:content-['✦'] after:text-[8px] after:text-white/30">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
