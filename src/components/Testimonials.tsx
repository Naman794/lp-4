import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ramesh Srivastava",
      city: "Lucknow",
      condition: "Cardiac bypass surgery",
      quote: "The clarity with which my condition was explained took away half my fear. The surgery went perfectly, and their post-op care was exceptional.",
      image: "https://images.unsplash.com/photo-1544168190-79c154273140?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Anita Desai",
      city: "Noida",
      condition: "Knee replacement",
      quote: "From the moment I checked in to the day I walked out on my own two feet, the entire ClearMedi team treated me with such warmth and respect.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Vivek Mathur",
      city: "Gurugram",
      condition: "Oncology treatment",
      quote: "Cancer is terrifying, but having a medical team that treats you like family makes the journey bearable. I owe them my life.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  return (
    <section className="section-padding bg-brand-alt border-y border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-brand-navy mb-4">Stories of recovery</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white border border-gray-200 p-8 rounded-[4px] flex flex-col shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} className="text-[#FFC107] fill-[#FFC107]" />
                ))}
              </div>
              <p className="font-serif italic text-[17px] text-brand-navy leading-relaxed mb-8 flex-1">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover grayscale" />
                <div>
                  <h4 className="font-sans font-bold text-[14px] text-brand-navy">{t.name}, {t.city}</h4>
                  <span className="text-[12px] text-gray-500 uppercase tracking-widest font-semibold">{t.condition}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="font-sans font-bold text-[15px] text-brand-navy hover:text-brand-teal transition-colors inline-flex items-center">
            Read more stories <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
