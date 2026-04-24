import { CheckCircle2 } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    { title: "NABH & JCI Accredited", desc: "Setting the highest standards for patient safety and quality of care." },
    { title: "Advanced surgical technology", desc: "Equipped with robotics and cutting-edge imaging for precision." },
    { title: "24×7 emergency & ICU care", desc: "Round-the-clock intensive care units and rapid response teams." },
    { title: "Transparent & affordable pricing", desc: "Clear cost estimates with no hidden charges for peace of mind." }
  ];

  return (
    <section className="bg-[#EAF5F2] md:p-6 pb-0 border-y border-[#D6ECE6]">
      <div className="bg-white p-6 md:p-12 max-w-[1200px] mx-auto border border-gray-100/50 shadow-sm rounded-sm flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
          <div className="aspect-[4/5] overflow-hidden rounded-sm bg-gray-200">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" alt="Hospital interior" className="w-full h-full object-cover grayscale opacity-80" />
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-sm mt-8 bg-gray-200">
            <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=400" alt="Medical equipment" className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply" />
          </div>
        </div>
        
        <div className="w-full md:w-1/2">
          <h2 className="text-xl font-serif text-brand-navy mb-8 relative inline-block pb-2">
            Why patients trust us
            <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-brand-teal"></span>
          </h2>
          <div className="space-y-6">
            {points.map((point, index) => (
              <div key={index} className="flex gap-4 p-4 border border-gray-50 rounded-sm hover:border-gray-100 transition-colors bg-white">
                <CheckCircle2 className="text-brand-teal shrink-0 mt-0.5" size={18} />
                <div>
                  <h3 className="font-bold text-gray-900 text-[12px] uppercase tracking-wider mb-1 mt-0.5">{point.title}</h3>
                  <p className="text-gray-500 text-[11px] font-sans">{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
