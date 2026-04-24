export default function NewsMedia() {
  const news = [
    {
      publisher: "Economic Times Health",
      title: "ClearMedi expands robotic surgery network across Tier-2 cities in India",
      excerpt: "The hospital chain announces an aggressive expansion plan to democratise access to advanced surgical care...",
      date: "Oct 12, 2024"
    },
    {
      publisher: "Times of India",
      title: "How ClearMedi's new AI triage system is reducing emergency wait times",
      excerpt: "A look inside the new technological implementation that promises to cut down patient wait times by up to 40%...",
      date: "Sep 28, 2024"
    },
    {
      publisher: "NDTV Healthcare",
      title: "Dr. Shashank Prabhu awarded Healthcare Visionary of the Year",
      excerpt: "The founder of ClearMedi was recognized for his contributions to making transparent healthcare accessible...",
      date: "Aug 15, 2024"
    }
  ];

  return (
    <section className="section-padding bg-brand-strip border-t border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <h2 className="text-3xl font-serif text-brand-navy mb-10">ClearMedi in the news</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <div key={i} className="bg-white p-6 border border-gray-200 rounded-[4px] flex flex-col hover:border-brand-teal transition-colors shadow-sm">
              <div className="text-[12px] font-bold uppercase tracking-widest text-gray-500 mb-4 pb-4 border-b border-gray-100">
                {item.publisher}
              </div>
              <h3 className="font-serif font-bold text-[18px] text-brand-navy mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="text-[14px] text-gray-600 mb-6 flex-1">
                {item.excerpt}
              </p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-[12px] text-gray-400">{item.date}</span>
                <a href="#" className="text-[13px] font-bold text-brand-teal hover:text-brand-teal-hover transition-colors inline-flex items-center">
                  Read article <span className="ml-1">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a href="#" className="font-sans font-bold text-[15px] text-brand-navy hover:text-brand-teal transition-colors inline-flex items-center">
            View all press <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
