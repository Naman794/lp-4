export default function AiAssistant() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="bg-white border border-gray-200 shadow-sm rounded-[4px] p-8 md:p-12 border-l-4 border-l-brand-navy relative overflow-hidden">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-serif text-brand-navy mb-3">Not sure where to start?</h2>
            <p className="text-gray-600 text-[16px]">
              Describe what you're feeling and our AI will connect you to the right ClearMedi doctor — instantly.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 mb-6 relative z-10">
            <input 
              type="text" 
              placeholder="Tell us your symptoms or concern…" 
              className="flex-1 border border-gray-300 rounded-[4px] px-5 py-3.5 text-[15px] focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal w-full"
            />
            <button className="bg-brand-teal text-white px-8 py-3.5 rounded-[4px] font-medium text-[15px] hover:bg-brand-teal-hover transition-colors whitespace-nowrap">
              Get matched
            </button>
          </div>

          <div className="flex flex-wrap gap-4 mb-10">
            <button className="border border-red-500 text-red-600 rounded-[4px] px-4 py-2 text-[13px] font-medium hover:bg-red-50 transition-colors">
              I need emergency help
            </button>
            <button className="border border-brand-teal text-brand-teal rounded-[4px] px-4 py-2 text-[13px] font-medium hover:bg-teal-50 transition-colors">
              I want to speak to a doctor today
            </button>
          </div>

          {/* Sample Resolved State Preview */}
          <div className="pt-8 border-t border-gray-100">
            <p className="text-[13px] text-gray-500 mb-6 uppercase tracking-widest font-semibold">Recommended matches based on "mild chest pain"</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-[4px] bg-gray-50/50">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150&h=150" alt="Dr. Sharma" className="w-16 h-16 rounded-full object-cover" />
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-lg text-brand-navy">Dr. A. Sharma</h4>
                  <p className="text-brand-teal text-[13px] mb-1">Senior Cardiologist</p>
                  <span className="inline-block bg-green-100 text-green-800 text-[11px] px-2 py-0.5 rounded-[4px] font-medium">Available now</span>
                </div>
                <button className="bg-brand-teal text-white px-5 py-2 text-[13px] rounded-[4px] font-medium hover:bg-brand-teal-hover transition-colors">Book</button>
              </div>

              <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-[4px] bg-gray-50/50">
                <img src="https://images.unsplash.com/photo-1594824436951-7f12bcceabcac?auto=format&fit=crop&q=80&w=150&h=150" alt="Dr. Verma" className="w-16 h-16 rounded-full object-cover" />
                <div className="flex-1">
                  <h4 className="font-serif font-bold text-lg text-brand-navy">Dr. N. Verma</h4>
                  <p className="text-brand-teal text-[13px] mb-1">Interventional Cardiology</p>
                  <span className="inline-block bg-green-100 text-green-800 text-[11px] px-2 py-0.5 rounded-[4px] font-medium">Available now</span>
                </div>
                <button className="bg-brand-teal text-white px-5 py-2 text-[13px] rounded-[4px] font-medium hover:bg-brand-teal-hover transition-colors">Book</button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
