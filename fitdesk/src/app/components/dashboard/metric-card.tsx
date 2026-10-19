import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  description: string;
};

export default function MetricCard({
  label,
  value,
  change,
  positive,
  icon: Icon,
  description,
}: MetricCardProps) {
  return (
    <article className="rounded-2xl border border-[#2a322b] bg-[#181d19] p-5 transition hover:border-[#43513e]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-[#9ca79d]">{label}</p>
          <p className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            {value}
          </p>
        </div>
        <div className="rounded-xl border border-[#35412c] bg-[#20291c] p-2.5 text-[#c6f36b]">
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${
            positive
              ? "bg-[#24331c] text-[#c6f36b]"
              : "bg-[#382422] text-[#f4a49b]"
          }`}
        >
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {change}
        </span>
        <span className="text-xs text-[#7f8a80]">{description}</span>
      </div>
    </article>
  );
}
