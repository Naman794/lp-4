export default function TrustNumbers() {
  const stats = [
    { value: "1000+", label: "Beds" },
    { value: "1200+", label: "Trained staffs" },
    { value: "200+", label: "Doctors" },
    { value: "25+", label: "Specialists" }
  ];

  return (
    <section className="bg-brand-navy section-padding">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-0 md:divide-x divide-white/20">
          {stats.map((stat, i) => (
            <div key={i} className="text-center px-4">
              <div className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-3">{stat.value}</div>
              <div className="text-[15px] text-white/70 font-sans font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
