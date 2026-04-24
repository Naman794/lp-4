import { Stethoscope, CalendarPlus, Video, Ambulance, HeartPulse } from 'lucide-react';

export default function QuickAccess() {
  const items = [
    { icon: Stethoscope, label: "Emergency consult" },
    { icon: CalendarPlus, label: "Book OPD" },
    { icon: Video, label: "Online consult" },
    { icon: Ambulance, label: "Ambulance" },
    { icon: HeartPulse, label: "Health packages" }
  ];

  return (
    <section className="bg-brand-strip border-y border-gray-200">
      <div className="max-w-[1200px] mx-auto flex flex-nowrap overflow-x-auto divide-x divide-gray-200">
        {items.map((item, i) => (
          <a key={i} href="#" className="flex-1 min-w-[180px] p-6 flex flex-col items-center justify-center gap-3 group hover:bg-white transition-colors">
            <item.icon size={32} strokeWidth={1.5} className="text-brand-navy group-hover:text-brand-teal transition-colors" />
            <span className="text-[14px] font-medium text-gray-700 group-hover:text-brand-teal transition-colors">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
