import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Amenities() {
  const containerRef = useRef<HTMLDivElement>(null);

  const facilities = [
    { name: "Modular OT suites", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" },
    { name: "Robotic surgery unit", img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600" },
    { name: "24×7 ICU & NICU", img: "https://images.unsplash.com/photo-1538108149393-cecf8dac74c5?auto=format&fit=crop&q=80&w=600" },
    { name: "Advanced imaging (3T MRI)", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" },
    { name: "In-house pharmacy", img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=600" },
    { name: "Private patient rooms", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600" }
  ];

  const scrollLeft = () => {
      containerRef.current?.scrollBy({ left: -400, behavior: 'smooth' });
  };

  const scrollRight = () => {
      containerRef.current?.scrollBy({ left: 400, behavior: 'smooth' });
  };

  return (
    <section className="section-padding bg-brand-alt border-y border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-serif text-brand-navy">
            World-class facilities
          </h2>
          <div className="hidden md:flex gap-2">
            <button onClick={scrollLeft} className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-white text-brand-navy transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={scrollRight} className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-white text-brand-navy transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative -mx-6 md:mx-0">
          <div 
            ref={containerRef}
            className="flex overflow-x-auto gap-4 hide-scrollbar snap-x snap-mandatory px-6 md:px-0 pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {facilities.map((fac, i) => (
              <div key={i} className="min-w-[320px] md:min-w-[400px] h-[300px] md:h-[400px] snap-start relative rounded-[4px] overflow-hidden group cursor-pointer shadow-sm">
                <img src={fac.img} alt={fac.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-black/20 to-transparent"></div>
                <h3 className="absolute bottom-6 left-6 right-6 text-white font-serif text-2xl font-bold">{fac.name}</h3>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
