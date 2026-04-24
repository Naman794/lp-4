export default function Awards() {
  const awards = [
    "JCI ACCREDITED",
    "NABH ACCREDITED",
    "NABL ACCREDITED",
    "INDIA TODAY BEST HOSPITAL 2024",
    "TIMES HEALTH ICON",
    "NDTV HEALTHCARE AWARD"
  ];

  return (
    <section className="section-padding bg-brand-strip border-y border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
        <h2 className="text-3xl font-serif text-brand-navy mb-8">Trusted and recognised</h2>
        <div className="w-24 h-[1px] bg-gray-300 mx-auto mb-16"></div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60">
          {awards.map((award, i) => (
            <div key={i} className="text-[11px] font-bold uppercase tracking-widest text-center text-gray-500 leading-snug max-w-[120px] font-sans">
              {award}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
