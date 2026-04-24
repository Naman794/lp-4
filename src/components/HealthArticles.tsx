import { ArrowRight } from 'lucide-react';

export default function HealthArticles() {
  const articles = [
    {
      category: "Cardiology",
      title: "Understanding early warning signs of heart disease",
      excerpt: "Learn how to identify subtle symptoms that could indicate underlying cardiovascular issues before they become severe.",
      image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=400"
    },
    {
      category: "Nutrition",
      title: "Dietary changes that support joint health",
      excerpt: "Discover the anti-inflammatory foods that can help manage arthritis symptoms and improve overall mobility.",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400"
    },
    {
      category: "Wellness",
      title: "The importance of regular preventive screenings",
      excerpt: "A comprehensive guide to the essential medical tests you need at every stage of your adult life.",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section className="bg-[#F0F4F8] py-16 border-y border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <h2 className="text-xl font-serif text-brand-navy mb-8 relative inline-block pb-2">
          Health Insights
          <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-brand-teal"></span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <div key={i} className="group cursor-pointer flex flex-col bg-white border border-gray-100 rounded-sm">
              <div className="aspect-[4/3] rounded-t-sm overflow-hidden border-b border-gray-100 relative">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-90"
                />
                <div className="absolute top-4 left-4 bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#0B2B5C] backdrop-blur-sm shadow-sm">
                  {article.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-sm font-bold text-brand-navy mb-3 group-hover:text-brand-teal transition-colors leading-relaxed">
                  {article.title}
                </h3>
                <p className="text-[11px] text-gray-500 flex-1">
                  {article.excerpt}
                </p>
                <div className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-brand-teal mt-6">
                  Read more <ArrowRight size={12} className="ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
