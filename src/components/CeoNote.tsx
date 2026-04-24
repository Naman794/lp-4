export default function CeoNote() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 items-center">
        
        <div className="w-full md:w-[40%] flex flex-col">
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600" 
            alt="Commander Navneet Bali" 
            className="w-full aspect-[4/5] object-cover rounded-[4px] mb-8"
          />
          <blockquote className="border-l-4 border-brand-teal pl-6">
            <p className="font-serif italic text-2xl text-brand-navy mb-4">
              "Transforming healthcare through strategic leadership, innovation, and accessible delivery."
            </p>
            <footer className="font-sans">
              <strong className="block text-brand-navy text-[15px]">Commander Navneet Bali</strong>
              <span className="text-gray-500 text-[13px] uppercase tracking-wider font-semibold">Executive Director and CEO</span>
            </footer>
          </blockquote>
        </div>

        <div className="w-full md:w-[60%] lg:pl-10">
          <h2 className="text-3xl font-serif text-brand-navy mb-8">About Our Leadership</h2>
          <div className="space-y-6 text-gray-600 text-[16px] leading-relaxed font-sans mt-2">
            <p>
              Commander Navneet Bali is a distinguished healthcare leader and former naval officer, currently serving as the Executive Director and Group CEO of ClearMedi Healthcare Pvt. Ltd., a Morgan Stanley–backed healthcare company. Since joining ClearMedi in September 2023, he has significantly expanded the organization’s capacity, increasing its bed strength from 250 to over 1,000 within just 1.5 years.
            </p>
            <p>
              In addition to his role at ClearMedi, Cdr. Bali is the co-founder of MedML, a global AI-driven SaaS platform focused on insurance technology. His leadership emphasizes innovation, operational excellence, and accessible healthcare delivery.
            </p>
            <p>
              Cdr. Bali is also recognized as a Top LinkedIn Voice in leadership, team building, and mentoring. He actively engages with the healthcare community through digital platforms, including hosting segments like "30 Seconds of Health".
            </p>
            <p>
              He has been featured in various media outlets, such as 93.4 MY FM in Gwalior, where he discussed ClearMedi’s mission and healthcare initiatives. Cdr. Bali's career reflects a commitment to transforming healthcare through strategic leadership and innovation.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
