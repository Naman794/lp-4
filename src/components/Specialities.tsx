import { useState, useRef } from 'react';
import { HeartPulse, Activity, Brain, Bone, Baby, Stethoscope, FileText, Wind, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Specialities() {
  const containerRef = useRef<HTMLDivElement>(null);

  const specialities = [
    { name: "Cardiac Care", icon: HeartPulse, desc: "300+ procedures performed", id: 1 },
    { name: "Cancer Care", icon: Activity, desc: "Personalised oncology", id: 2 },
    { name: "Neurosciences", icon: Brain, desc: "Advanced neurosurgery", id: 3 },
    { name: "Orthopaedics", icon: Bone, desc: "Joint & trauma care", id: 4 },
    { name: "Women's Health", icon: Baby, desc: "Comprehensive maternity", id: 5 },
    { name: "Gastrosciences", icon: Stethoscope, desc: "Digestive health", id: 6 },
    { name: "Renal Sciences", icon: FileText, desc: "Dialysis & transplantation", id: 7 },
    { name: "Pulmonology", icon: Wind, desc: "Respiratory medicine", id: 8 }
  ];

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative overflow-visible">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-serif text-brand-navy mb-4 inline-block relative">
              Our specialities
              <span className="absolute bottom-[-8px] left-0 w-16 h-[2px] bg-brand-teal"></span>
            </h2>
            <p className="text-gray-600 mt-4 text-[16px]">From routine care to complex procedures — all under one roof.</p>
          </div>
          <div className="hidden md:flex gap-2">
            <button onClick={scrollLeft} className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 text-brand-navy transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={scrollRight} className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 text-brand-navy transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative -mx-6 md:mx-0 px-6 md:px-0">
          <div 
            ref={containerRef}
            className="flex overflow-x-auto gap-6 pb-4 hide-scrollbar snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {specialities.map((spec) => (
              <div key={spec.id} className="min-w-[260px] max-w-[260px] snap-start border border-gray-200 p-6 rounded-[4px] hover:border-brand-teal transition-colors flex flex-col group bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] cursor-pointer">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-teal/5 transition-colors">
                  <spec.icon size={24} strokeWidth={1.5} className="text-brand-navy group-hover:text-brand-teal transition-colors" />
                </div>
                <h3 className="font-serif font-bold text-[20px] text-brand-navy mb-2">{spec.name}</h3>
                <p className="text-gray-500 text-[14px] mb-8 flex-1 font-sans">{spec.desc}</p>
                <div className="inline-flex items-center text-[14px] font-bold text-brand-teal hover:text-brand-teal-hover transition-colors">
                  Explore <span className="ml-2">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
