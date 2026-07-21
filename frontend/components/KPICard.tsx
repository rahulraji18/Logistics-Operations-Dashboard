import { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface KPICardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: "primary" | "transit" | "delivered" | "delayed";
  sublabel?: string;
}

const ACCENTS = {
  primary: { bg: "bg-route-primary/10", text: "text-route-primary" },
  transit: { bg: "bg-route-transit/10", text: "text-route-transit" },
  delivered: { bg: "bg-route-delivered/10", text: "text-route-delivered" },
  delayed: { bg: "bg-route-delayed/10", text: "text-route-delayed" },
};

export default function KPICard({ label, value, icon: Icon, accent = "primary", sublabel }: KPICardProps) {
  const colors = ACCENTS[accent];
  return (
    <div className="bg-surface-card rounded-card shadow-card border border-gray-100 p-5 flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-slate-600 uppercase tracking-wide mb-2">{label}</p>
        <p className="font-display text-2xl text-slate-900">{value}</p>
        {sublabel && <p className="text-xs text-slate-400 mt-1">{sublabel}</p>}
      </div>
      <div className={clsx("h-9 w-9 rounded-lg flex items-center justify-center shrink-0", colors.bg)}>
        <Icon size={18} className={colors.text} />
      </div>
    </div>
  );
}
