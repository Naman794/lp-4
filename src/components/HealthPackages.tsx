import { Check } from 'lucide-react';

export default function HealthPackages() {
  const packages = [
    {
      name: "Basic",
      price: "999",
      popular: false,
      tests: ["Complete Blood Count (CBC)", "Fasting Blood Sugar", "Lipid Profile", "Liver Function Test", "Kidney Function Test"]
    },
    {
      name: "Comprehensive",
      price: "2,499",
      popular: true,
      tests: ["All Basic tests", "Thyroid Profile (T3, T4, TSH)", "Vitamin D & B12", "HbA1c (Diabetes screening)", "Urine Routine Examination", "ECG"]
    },
    {
      name: "Advanced",
      price: "4,499",
      popular: false,
      tests: ["All Comprehensive tests", "Ultrasound Whole Abdomen", "Chest X-Ray", "TMT or ECHO", "Cancer Marker levels", "Detailed Physician Consult"]
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-brand-navy mb-4">Preventive health packages</h2>
          <p className="text-gray-600 text-[16px]">Catch it early. Invest in clarity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <div key={i} className={`border rounded-[4px] bg-white flex flex-col ${pkg.popular ? 'border-brand-teal shadow-[0_2px_8px_rgba(0,0,0,0.06)] relative' : 'border-gray-200'}`}>
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-teal text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Most popular
                </div>
              )}
              <div className="p-8 border-b border-gray-100 text-center">
                <h3 className="font-serif text-2xl text-brand-navy mb-2">{pkg.name}</h3>
                <div className="text-brand-navy font-bold text-4xl mb-1 flex items-start justify-center">
                  <span className="text-xl mt-1 mr-1 text-gray-400">₹</span>{pkg.price}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <ul className="space-y-4 mb-8 flex-1">
                  {pkg.tests.map((test, j) => (
                    <li key={j} className="flex flex-row items-start gap-3">
                      <Check size={18} className="text-brand-teal shrink-0 mt-0.5" />
                      <span className="text-[14px] text-gray-600">{test}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-[4px] font-medium text-[15px] transition-colors ${pkg.popular ? 'bg-brand-teal text-white hover:bg-brand-teal-hover' : 'border border-gray-300 text-brand-navy hover:bg-gray-50'}`}>
                  Book now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
