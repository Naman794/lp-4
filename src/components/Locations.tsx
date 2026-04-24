import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Locations() {
  const locations = [
    { name: "ClearMedi DMH Multispeciality Hospital", city: "Varanasi", type: "Hospital" },
    { name: "ClearMedi Bahra Multispeciality Hospital", city: "Mohali", type: "Hospital" },
    { name: "PrimaCare Clearmedi Multispeciality Hospital", city: "Noida", type: "Hospital" },
    { name: "ClearMedi Paridhi Multispeciality Hospital", city: "Gwalior", type: "Hospital" },
    { name: "ClearMedi Multispeciality Hospital", city: "Mysore", type: "Hospital" },
    { name: "ClearMedi Monark Cancer Hospital", city: "Nanded", type: "Hospital" },
    { name: "ClearMedi Radiant Hospital", city: "Mysore", type: "Hospital" },
    { name: "Guru Hospital", city: "Madurai", type: "Partner" },
    { name: "BIMR Oncology Centre", city: "Gwalior", type: "Partner" },
    { name: "Ashwin Hospital", city: "Coimbatore", type: "Partner" },
    { name: "Kailash Cancer Hospital & Research Centre", city: "Baroda", type: "Partner" }
  ];

  const [activeLoc, setActiveLoc] = useState(locations[0]);

  return (
    <section className="bg-white border-b border-gray-100 py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-1/3">
          <h2 className="text-xl font-serif text-brand-navy mb-6 relative pb-2 inline-block">
            Our Network
            <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-brand-teal"></span>
          </h2>
          <div className="flex flex-col border border-gray-100 rounded-sm divide-y divide-gray-100 max-h-[550px] overflow-y-auto">
            {locations.map((loc, i) => (
              <div 
                key={i} 
                onClick={() => setActiveLoc(loc)}
                className={`p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4 cursor-pointer transition-colors ${
                  activeLoc.name === loc.name 
                    ? "bg-brand-gray-light border-l-2 border-l-brand-teal" 
                    : "hover:bg-gray-50 border-l-2 border-l-transparent"
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin className={`${activeLoc.name === loc.name ? "text-brand-teal" : "text-gray-400"} mt-0.5 shrink-0 transition-colors`} size={16} />
                  <div>
                    <h3 className={`font-bold text-[12px] mb-1 leading-tight ${activeLoc.name === loc.name ? "text-brand-teal" : "text-gray-900"}`}>
                      {loc.name}
                    </h3>
                    <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">
                      {loc.city} <span className="opacity-50 mx-1">•</span> <span className={loc.type === 'Partner' ? 'text-gray-400' : 'text-brand-teal/80'}>{loc.type}</span>
                    </p>
                  </div>
                </div>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(loc.name + ', ' + loc.city)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center text-[10px] uppercase font-bold text-brand-teal shrink-0 mt-1 hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
        
        <div className="w-full md:w-2/3">
          <div className="bg-gray-100 rounded-sm border border-gray-100 aspect-square md:aspect-auto md:h-full relative overflow-hidden min-h-[400px]">
            <iframe 
              width="100%" 
              height="100%" 
              style={{ minHeight: '100%', minWidth: '100%', border: 0, position: 'absolute', top: 0, left: 0 }} 
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeLoc.name + ', ' + activeLoc.city)}&t=&z=14&ie=UTF8&iwloc=&output=embed`} 
              allowFullScreen 
              title={`Google Map showing ${activeLoc.name}`}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
