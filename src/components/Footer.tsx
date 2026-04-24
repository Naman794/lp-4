import { Facebook, Twitter, Instagram, Linkedin, Youtube, MapPin, Phone, Smartphone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#071d40] text-white pt-20 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-10 mb-16">
          
          {/* Col 1 */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6 shrink-0">
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <circle cx="50" cy="50" r="32" stroke="url(#blue_gradient_footer)" strokeWidth="16" />
                <defs>
                  <linearGradient id="blue_gradient_footer" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3b82f6" />
                    <stop offset="1" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="w-[1.5px] h-10 bg-white/20 shrink-0"></div>
              <div className="flex flex-col justify-center shrink-0">
                <span className="font-sans font-bold text-[18px] tracking-tight text-white leading-none whitespace-nowrap">ClearMedi Healthcare</span>
                <span className="font-sans text-[11px] text-white/80 tracking-wide mt-1 font-medium whitespace-nowrap">Everyone, Everywhere, Equally</span>
              </div>
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-white/60 hover:text-white transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-bold text-[12px] uppercase tracking-widest text-[#4AA4DB] mb-6">Treatments</h4>
            <ul className="space-y-3 text-[14px] text-white/80">
              <li><a href="#" className="hover:text-brand-teal transition-colors">Cardiac Care</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Cancer Care</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Orthopaedics</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Neurosciences</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Women's Health</a></li>
              <li className="pt-2"><a href="#" className="text-brand-teal hover:text-white transition-colors font-medium">View all →</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-bold text-[12px] uppercase tracking-widest text-[#4AA4DB] mb-6">Patient Services</h4>
            <ul className="space-y-3 text-[14px] text-white/80">
              <li><a href="#" className="hover:text-brand-teal transition-colors">Book OPD</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Online consult</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Health packages</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Insurance & TPA</a></li>
              <li><a href="#" className="text-[#FF5252] hover:text-[#ff7676] transition-colors font-medium">Emergency</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-bold text-[12px] uppercase tracking-widest text-[#4AA4DB] mb-6">Company</h4>
            <ul className="space-y-3 text-[14px] text-white/80">
              <li><a href="#" className="hover:text-brand-teal transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Leadership</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Press & media</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Contact us</a></li>
            </ul>
          </div>

          {/* Col 5 */}
          <div>
            <h4 className="font-bold text-[12px] uppercase tracking-widest text-[#4AA4DB] mb-6">Contact</h4>
            <ul className="space-y-5 text-[14px] text-white/80">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="shrink-0 mt-1 opacity-50" />
                <span className="leading-relaxed">2nd floor, C7, Block D, Noida Sector 3, Noida, Uttar Pradesh 201301</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="shrink-0 opacity-50" />
                <span>24×7 Helpline: <br /><strong className="text-white">+91 9599565977</strong></span>
              </li>
              <li className="flex gap-3 items-center mt-4">
                <Smartphone size={16} className="shrink-0 opacity-50 mt-1" />
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] opacity-70">Download our app</span>
                  <div className="flex gap-2">
                    <button className="border border-white/20 rounded-[4px] px-3 py-1.5 text-[11px] font-bold hover:bg-white/10 transition-colors">iOS</button>
                    <button className="border border-white/20 rounded-[4px] px-3 py-1.5 text-[11px] font-bold hover:bg-white/10 transition-colors">Android</button>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-white/50">
          <div>&copy; {new Date().getFullYear()} ClearMedi Healthcare. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-white transition-colors">Terms of use</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
