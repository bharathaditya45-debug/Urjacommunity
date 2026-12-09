import { Info } from 'lucide-react';

interface AssumptionBannerProps {
  title: string;
  items: string[];
}

export function AssumptionBanner({ title, items }: AssumptionBannerProps) {
  return (
    <section
      aria-label={title}
      className="bg-[#EEF3EF] border border-[#DCE3DF] rounded-xl p-5 space-y-2.5"
    >
      <div className="flex items-center gap-2 text-[#0E3B2C]">
        <Info className="w-4 h-4 shrink-0" />
        <h3 className="font-display text-sm font-semibold text-[#0E3B2C]">
          {title}
        </h3>
      </div>
      <ul className="space-y-1.5 text-xs text-[#4B5D54] leading-relaxed list-disc pl-5">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
