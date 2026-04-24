import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

export default function HealthInsights() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement>, dir: 'left' | 'right') => {
    if (ref.current) {
      ref.current.scrollBy({ left: dir === 'left' ? -350 : 350, behavior: 'smooth' });
    }
  };

  const articlesRow1 = [
    { cat: "Cardiology", title: "Understanding early warning signs of heart disease", excerpt: "Learn how to identify subtle symptoms.", time: "4 min read", img: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=600" },
    { cat: "Nutrition", title: "Dietary changes that support joint health", excerpt: "Anti-inflammatory foods for arthritis.", time: "5 min read", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600" },
    { cat: "Wellness", title: "The importance of regular preventive screenings", excerpt: "A guide to essential medical tests.", time: "6 min read", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600" },
    { cat: "Pediatrics", title: "Navigating your child's first fever", excerpt: "What to do and when to worry.", time: "3 min read", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600" },
    { cat: "Mental Health", title: "Managing stress in a high-pressure job", excerpt: "Practical tips for everyday wellness.", time: "5 min read", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600" }
  ];

  const articlesRow2 = [
    { cat: "Neurology", title: "Migraines vs Headaches: Knowing the difference", excerpt: "Key distinctions in symptoms and treatments.", time: "4 min read", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600" },
    { cat: "Orthopaedics", title: "Post-surgery rehabilitation exercises", excerpt: "Safe movements to regain strength.", time: "7 min read", img: "https://images.unsplash.com/photo-1538108149393-cecf8dac74c5?w=600" },
    { cat: "Oncology", title: "Navigating the first 30 days of a diagnosis", excerpt: "Emotional and practical steps forward.", time: "8 min read", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600" },
    { cat: "Women's Health", title: "Understanding menopause and hormonal changes", excerpt: "What to expect in your 40s and 50s.", time: "6 min read", img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=600" }
  ];

  const renderCard = (article: any, key: number) => (
    <div key={key} className="min-w-[280px] max-w-[280px] md:min-w-[320px] md:max-w-[320px] snap-start flex flex-col group cursor-pointer border border-transparent">
      <div className="aspect-[4/3] rounded-[4px] overflow-hidden mb-4 relative">
        <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-90" />
        <div className="absolute top-3 left-3 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-navy rounded-[2px] shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          {article.cat}
        </div>
      </div>
      <h3 className="font-serif font-bold text-[18px] text-brand-navy mb-2 leading-snug group-hover:text-brand-teal transition-colors line-clamp-2">
        {article.title}
      </h3>
      <p className="text-[14px] text-gray-500 mb-3 truncate">
        {article.excerpt}
      </p>
      <div className="flex items-center text-[12px] text-gray-400 font-medium mt-auto">
        <Clock size={12} className="mr-1.5" />
        {article.time}
      </div>
    </div>
  );

  return (
    <section className="section-padding bg-white border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <h2 className="text-3xl font-serif text-brand-navy mb-12">Health insights</h2>

        {/* Row 1 */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-[18px] font-serif font-bold text-gray-800 border-b-2 border-brand-teal pb-1">Trending now</h3>
            <div className="hidden md:flex gap-2">
              <button onClick={() => scroll(row1Ref, 'left')} className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 text-brand-navy transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => scroll(row1Ref, 'right')} className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 text-brand-navy transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="relative -mx-6 md:mx-0 pr-6 md:pr-0">
            <div ref={row1Ref} className="flex overflow-x-auto gap-6 hide-scrollbar pl-6 md:pl-0 snap-x snap-mandatory pb-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {articlesRow1.map((art, i) => renderCard(art, i))}
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div>
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-[18px] font-serif font-bold text-gray-800 border-b-2 border-brand-teal pb-1">Recently published</h3>
            <div className="hidden md:flex gap-2">
              <button onClick={() => scroll(row2Ref, 'left')} className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 text-brand-navy transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => scroll(row2Ref, 'right')} className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 text-brand-navy transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="relative -mx-6 md:mx-0 pr-6 md:pr-0">
            <div ref={row2Ref} className="flex overflow-x-auto gap-6 hide-scrollbar pl-6 md:pl-0 snap-x snap-mandatory pb-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {articlesRow2.map((art, i) => renderCard(art, i))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
