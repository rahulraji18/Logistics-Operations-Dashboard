export default function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between h-16 px-6 md:px-8 border-b border-gray-100 bg-surface-card/60 sticky top-0 z-10 backdrop-blur">
      <div>
        <h1 className="font-display text-lg text-slate-900">{title}</h1>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
