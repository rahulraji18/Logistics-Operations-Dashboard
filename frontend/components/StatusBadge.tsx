import { getStatusMeta } from "@/lib/status";

export default function StatusBadge({ status }: { status?: string | null }) {
  const meta = getStatusMeta(status);
  const label =
    meta?.label ??
    status
      ?.toString()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase()) ??
    "Unknown";

  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
      style={{
        color: meta?.color ?? "#667085",
        backgroundColor: meta?.bg ?? "#F2F4F7",
      }}
    >
      {label}
    </span>
  );
}
