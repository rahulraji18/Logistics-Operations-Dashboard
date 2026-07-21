"use client";

import Link from "next/link";
import { ArrowUpDown } from "lucide-react";
import type { Shipment, ShipmentQueryParams } from "@/types";
import StatusBadge from "./StatusBadge";
import { formatDate, getStatusMeta } from "@/lib/status";

interface ShipmentTableProps {
  shipments: Shipment[];
  sortBy?: string;
  order?: "ASC" | "DESC";
  onSort: (field: string) => void;
  isLoading?: boolean;
}

const COLUMNS: { key: string; label: string; sortable?: boolean }[] = [
  { key: "trackingNumber", label: "Tracking #", sortable: true },
  { key: "route", label: "Route" },
  { key: "customerName", label: "Customer", sortable: true },
  { key: "executive", label: "Executive" },
  { key: "status", label: "Status", sortable: true },
  { key: "estimatedDelivery", label: "Est. delivery", sortable: true },
];

function routeColor(status: Shipment["status"]) {
  return getStatusMeta(status)?.color;
}

export default function ShipmentTable({ shipments, sortBy, order, onSort, isLoading }: ShipmentTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 text-left">
            {COLUMNS.map((col) => (
              <th key={col.key} className="px-5 py-3 font-medium text-slate-600 whitespace-nowrap">
                {col.sortable ? (
                  <button
                    onClick={() => onSort(col.key)}
                    className="inline-flex items-center gap-1 hover:text-slate-900 transition"
                  >
                    {col.label}
                    <ArrowUpDown
                      size={12}
                      className={sortBy === col.key ? "text-route-primary" : "text-slate-300"}
                    />
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody>
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <tr key={i} className="border-b border-gray-50">
                <td colSpan={COLUMNS.length + 1} className="px-5 py-4">
                  <div className="h-4 bg-gray-100 rounded animate-pulse w-full max-w-md" />
                </td>
              </tr>
            ))}

          {!isLoading && shipments.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length + 1} className="px-5 py-16 text-center">
                <p className="text-sm text-slate-600 font-medium">No shipments match these filters</p>
                <p className="text-xs text-slate-400 mt-1">Try clearing search or filters to see more results.</p>
              </td>
            </tr>
          )}

          {!isLoading &&
            shipments.map((s) => (
              <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/60 transition">
                <td className="px-5 py-3.5 font-mono text-xs text-slate-900 whitespace-nowrap">
                  {s.trackingNumber}
                </td>
                <td className="px-5 py-3.5 min-w-[200px]">
                  <div className="route-line text-xs text-slate-600" style={{ color: routeColor(s.status) }}>
                    <span className="node" />
                    <span className="path" />
                    <span className="node" />
                  </div>
                  <div className="flex justify-between text-xs text-slate-600 mt-1">
                    <span className="truncate max-w-[90px]">{s.origin}</span>
                    <span className="truncate max-w-[90px]">{s.destination}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-900 whitespace-nowrap">{s.customerName}</td>
                <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                  {s.executive?.name ?? "Unassigned"}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={s.status} />
                </td>
                <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                  {formatDate(s.estimatedDelivery)}
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap">
                  <Link
                    href={`/shipments/${s.id}`}
                    className="text-xs font-medium text-route-primary hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
