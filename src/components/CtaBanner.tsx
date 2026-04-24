export default function CtaBanner() {
  return (
    <section className="bg-brand-navy py-24">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
          Ready to speak to a doctor today?
        </h2>
        <p className="text-lg text-white/80 mb-10 font-sans">
          Same-day appointments. Transparent pricing. Real answers.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-brand-teal text-white rounded-[4px] px-8 py-3.5 text-[15px] font-medium hover:bg-brand-teal-hover transition-colors">
            Book an appointment
          </button>
          <a href="tel:+919599565977" className="w-full sm:w-auto border border-white text-white rounded-[4px] px-8 py-3.5 text-[15px] font-medium hover:bg-white hover:text-brand-navy transition-colors text-center">
            Call us: +91 9599565977
          </a>
        </div>
      </div>
    </section>
  );
}
