const SPONSORS = [
  { name: 'ATRAIN', logo: '/assets/sponsor-atrain.png' },
  { name: 'ROERGEP', logo: '/assets/sponsor-roergep.png' },
  { name: 'EXPERIENCE TERRASSA', logo: '/assets/sponsor-terrassa.png' },
];

export default function Sponsors() {
  return (
    <section
      aria-label="Auspiciadores oficiales y alianzas estratégicas"
      className="py-[28px] bg-[#f5f7fb] border-b border-[#e2e8f0]"
    >
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto text-center">
        <p className="text-navy/70 font-extrabold text-[11px] tracking-[0.16em] uppercase mb-[18px]">
          Auspiciadores Oficiales y Alianzas Estratégicas
        </p>

        <div className="flex flex-wrap items-center justify-center gap-[32px] min-[651px]:gap-[56px]">
          {SPONSORS.map((sponsor) => (
            <div
              key={sponsor.name}
              className="flex items-center justify-center h-[42px] opacity-80 hover:opacity-100 transition-opacity"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-h-[36px] w-auto object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}