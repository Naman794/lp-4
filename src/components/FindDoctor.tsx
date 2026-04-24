import { Star } from 'lucide-react';

export default function FindDoctor() {
  const doctors = [
    {
      name: "Dr. Rajiv Menon",
      specialty: "Orthopaedics & Joint Replacement",
      credentials: "MS (Ortho), Fellowship in Arthroplasty • 18 years exp.",
      rating: 4.9,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      name: "Dr. Sunita Rao",
      specialty: "Obstetrics & Gynaecology",
      credentials: "MD (Obs & Gynae), DGO • 22 years exp.",
      rating: 4.8,
      reviews: 310,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      name: "Dr. Kabir Das",
      specialty: "Neurology",
      credentials: "DM (Neurology), MD (Medicine) • 15 years exp.",
      rating: 4.9,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1537368910025-702800faa86b?auto=format&fit=crop&q=80&w=200&h=200"
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="mb-10">
          <h2 className="text-3xl font-serif text-brand-navy mb-4 inline-block relative">
            Find a doctor on your schedule
            <span className="absolute bottom-[-8px] left-0 w-16 h-[2px] bg-brand-teal"></span>
          </h2>
          <p className="text-gray-600 mt-4 text-[16px]">Filter by what you need, not by what's available.</p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 bg-brand-alt p-6 rounded-[4px] border border-gray-100">
          <input type="text" placeholder="Symptom / Condition" className="border border-gray-300 rounded-[4px] px-3 py-2.5 text-[15px] w-full focus:outline-none focus:border-brand-teal" />
          <select className="border border-gray-300 rounded-[4px] px-3 py-2.5 text-[15px] w-full focus:outline-none focus:border-brand-teal bg-white text-gray-700">
            <option value="">Department</option>
            <option value="cardio">Cardiology</option>
            <option value="neuro">Neurology</option>
            <option value="ortho">Orthopaedics</option>
          </select>
          <input type="date" className="border border-gray-300 rounded-[4px] px-3 py-2.5 text-[15px] w-full focus:outline-none focus:border-brand-teal bg-white text-gray-700" />
          <div className="flex bg-white border border-gray-300 rounded-[4px] overflow-hidden">
            <button className="flex-1 text-[14px] font-medium bg-brand-navy text-white py-2.5">In-person</button>
            <button className="flex-1 text-[14px] font-medium text-gray-600 hover:bg-gray-50 py-2.5">Online</button>
          </div>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {doctors.map((doc, i) => (
            <div key={i} className="border border-gray-200 rounded-[4px] p-6 flex flex-col hover:border-brand-teal transition-colors shadow-sm bg-white">
              <div className="flex items-center gap-5 mb-5">
                <img src={doc.image} alt={doc.name} className="w-20 h-20 rounded-full object-cover border border-gray-100 p-0.5" />
                <div>
                  <h3 className="font-serif font-bold text-xl text-brand-navy mb-1">{doc.name}</h3>
                  <p className="text-brand-teal text-[14px] font-medium leading-tight">{doc.specialty}</p>
                </div>
              </div>
              <p className="text-[13px] text-gray-500 mb-4 flex-1">{doc.credentials}</p>
              <div className="flex items-center gap-1.5 mb-6">
                <Star size={16} className="text-[#FFC107] fill-[#FFC107]" />
                <span className="font-bold text-[13px] text-gray-800">{doc.rating}</span>
                <span className="text-gray-500 text-[12px]">({doc.reviews} verified reviews)</span>
              </div>
              <div className="mt-auto grid grid-cols-2 gap-3">
                <button className="border border-brand-navy text-brand-navy rounded-[4px] py-2 text-[14px] font-medium hover:bg-brand-navy hover:text-white transition-colors">
                  View profile
                </button>
                <button className="bg-brand-teal text-white rounded-[4px] py-2 text-[14px] font-medium hover:bg-brand-teal-hover transition-colors">
                  Book appointment
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-right">
          <a href="#" className="font-sans font-bold text-[15px] text-brand-navy hover:text-brand-teal transition-colors inline-flex items-center">
            See all doctors <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
