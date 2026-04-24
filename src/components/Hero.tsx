import { Search, Clock, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        <div className="w-full lg:w-[55%]">
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight font-serif text-brand-navy mb-6">
            You deserve clarity.<br />We deliver care.
          </h1>
          <p className="text-lg text-gray-600 mb-10 font-sans">
            Expert doctors, same-day appointments, transparent treatment at ClearMedi.
          </p>
          
          <div className="flex items-center w-full bg-white border border-gray-300 rounded-[4px] p-1.5 focus-within:border-brand-teal focus-within:ring-1 focus-within:ring-brand-teal transition-all mb-8 shadow-sm">
            <Search className="text-gray-400 ml-3 mr-2 shrink-0" size={20} />
            <input 
              type="text" 
              placeholder="Search by symptom, doctor name, or speciality…" 
              className="flex-1 bg-transparent border-none outline-none text-[15px] px-2 py-2.5 text-gray-800 placeholder:text-gray-400 min-w-0"
            />
            <button className="bg-brand-teal hover:bg-brand-teal-hover text-white px-6 py-3 rounded-[4px] text-[15px] font-medium transition-colors shrink-0 flex items-center">
              Find care <span className="ml-2">→</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
              <span>Doctors available now</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-gray-500" />
              <span>Same-day slots open</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-gray-500" />
              <span>NABH accredited</span>
            </div>
          </div>
        </div>
        
        <div className="w-full lg:w-[45%]">
          <img 
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
            alt="Reassuring doctor listening to a patient" 
            className="w-full h-[500px] object-cover rounded-[4px]"
          />
        </div>

      </div>
    </section>
  );
}
