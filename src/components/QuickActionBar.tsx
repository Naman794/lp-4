import { Calendar, Stethoscope, PhoneCall, Ambulance, Activity } from 'lucide-react';

export default function QuickActionBar() {
  const actions = [
    { icon: <Calendar size={18} />, label: "Book OPD", emergency: false },
    { icon: <Stethoscope size={18} />, label: "Find a Doctor", emergency: false },
    { icon: <PhoneCall size={18} />, label: "Emergency", emergency: true },
    { icon: <Ambulance size={18} />, label: "Ambulance", emergency: false },
    { icon: <Activity size={18} />, label: "Health Packages", emergency: false },
  ];

  return (
    <div className="w-full bg-brand-gray-light border-b border-gray-200 h-auto md:h-20 flex items-center justify-center">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 flex flex-wrap md:flex-nowrap items-center justify-center gap-6 md:gap-12 py-4 md:py-0">
        {actions.map((action, index) => (
          <button 
            key={index} 
            className={`flex flex-col items-center gap-1 md:pr-12 md:last:pr-0 transition-colors group ${
              index !== actions.length - 1 ? 'md:border-r border-gray-200' : ''
            } ${action.emergency ? 'text-red-600' : 'text-brand-navy hover:text-brand-teal'}`}
          >
            <span className={`text-[11px] font-bold uppercase tracking-widest ${action.emergency ? 'text-red-600' : 'text-gray-500 group-hover:text-brand-teal'}`}>
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
