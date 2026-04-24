import { Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="w-full mx-auto px-4 lg:px-8 xl:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 shrink-0">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-10 md:h-10 shrink-0">
            <circle cx="50" cy="50" r="32" stroke="url(#blue_gradient)" strokeWidth="16" />
            <defs>
              <linearGradient id="blue_gradient" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3b82f6" />
                <stop offset="1" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
          </svg>
          <div className="w-[1.5px] h-8 md:h-10 bg-gray-300 shrink-0"></div>
          <div className="flex flex-col justify-center shrink-0">
            <span className="font-sans font-bold text-[18px] md:text-[22px] tracking-tight text-gray-900 leading-none whitespace-nowrap">ClearMedi Healthcare</span>
            <span className="font-sans text-[10px] md:text-[13px] text-gray-800 tracking-wide mt-1 font-medium whitespace-nowrap">Everyone, Everywhere, Equally</span>
          </div>
        </div>
        
        <nav className="hidden lg:flex items-center gap-4 xl:gap-8 shrink-0">
          <a href="#" className="text-[15px] font-medium text-brand-navy hover:text-brand-teal transition-colors whitespace-nowrap">Specialities</a>
          <a href="#" className="text-[15px] font-medium text-brand-navy hover:text-brand-teal transition-colors whitespace-nowrap">Find a Doctor</a>
          <a href="#" className="text-[15px] font-medium text-brand-navy hover:text-brand-teal transition-colors whitespace-nowrap">Health Packages</a>
          <a href="#" className="text-[15px] font-medium text-brand-navy hover:text-brand-teal transition-colors whitespace-nowrap">About Us</a>
          <a href="#" className="text-[15px] font-medium text-brand-navy hover:text-brand-teal transition-colors whitespace-nowrap">Contact</a>
        </nav>

        <div className="flex items-center gap-3 md:gap-4 xl:gap-6 shrink-0">
          <div className="hidden xl:flex items-center gap-2 text-brand-teal whitespace-nowrap">
            <Phone size={18} />
            <a href="tel:+919599565977" className="font-bold text-[15px]">+91 9599565977</a>
          </div>
          <button className="hidden sm:block bg-brand-teal text-white rounded-[4px] px-6 py-2.5 text-[14px] font-medium hover:bg-brand-teal-hover transition-colors whitespace-nowrap">
            Book appointment
          </button>
          <button className="lg:hidden text-brand-navy p-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
