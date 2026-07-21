"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Phone, Weight, User } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { getShipmentById, getShipmentHistory } from "@/lib/api";
import { formatDate, formatDateTime, STATUS_META } from "@/lib/status";
import type { Shipment, ShipmentHistoryEntry } from "@/types";

export default function ShipmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [history, setHistory] = useState<ShipmentHistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const [s, h] = await Promise.all([getShipmentById(id), getShipmentHistory(id)]);
        if (!cancelled) {
          setShipment(s);
          setHistory(h);
        }
      } catch (err) {
        if (!cancelled) setError("Couldn't load this shipment. It may not exist, or the API is unreachable.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div>
      <PageHeader
        title="Shipment detail"
        subtitle={shipment ? shipment.trackingNumber : undefined}
        action={
          <button
            onClick={() => router.push("/shipments")}
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 transition"
          >
            <ArrowLeft size={15} />
            Back to shipments
          </button>
        }
      />

      <div className="p-6 md:p-8 max-w-4xl space-y-6">
        {error && <div className="bg-red-50 text-route-delayed text-sm rounded-lg px-4 py-3">{error}</div>}

        {isLoading && (
          <div className="space-y-4">
            <div className="h-32 bg-gray-100 rounded-card animate-pulse" />
            <div className="h-48 bg-gray-100 rounded-card animate-pulse" />
          </div>
        )}

        {!isLoading && shipment && (
          <>
            {/* Route summary card - manifest signature */}
            <div className="bg-surface-card rounded-card shadow-card border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="font-mono text-xs text-slate-400 mb-1">{shipment.trackingNumber}</p>
                  <StatusBadge status={shipment.status} />
                </div>
                <p className="text-xs text-slate-400">
                  Created {formatDate(shipment.createdAt)}
                </p>
              </div>

              <div
                className="route-line text-sm mb-2"
                style={{ color: STATUS_META[shipment.status].color }}
              >
                <span className="node" />
                <span className="path" />
                <span className="node" />
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Origin</p>
                  <p className="text-sm font-medium text-slate-900">{shipment.origin}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 mb-0.5">Destination</p>
                  <p className="text-sm font-medium text-slate-900">{shipment.destination}</p>
                </div>
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-surface-card rounded-card shadow-card border border-gray-100 p-5">
                <div className="flex items-center gap-2 text-slate-400 mb-1.5">
                  <User size={14} />
                  <p className="text-xs uppercase tracking-wide">Customer</p>
                </div>
                <p className="text-sm font-medium text-slate-900">{shipment.customerName}</p>
                {shipment.customerPhone && (
                  <p className="text-xs text-slate-400 mt-0.5">{shipment.customerPhone}</p>
                )}
              </div>

              <div className="bg-surface-card rounded-card shadow-card border border-gray-100 p-5">
                <div className="flex items-center gap-2 text-slate-400 mb-1.5">
                  <Phone size={14} />
                  <p className="text-xs uppercase tracking-wide">Delivery executive</p>
                </div>
                <p className="text-sm font-medium text-slate-900">
                  {shipment.executive?.name ?? "Unassigned"}
                </p>
                {shipment.executive?.phone && (
                  <p className="text-xs text-slate-400 mt-0.5">{shipment.executive.phone}</p>
                )}
              </div>

              <div className="bg-surface-card rounded-card shadow-card border border-gray-100 p-5">
                <div className="flex items-center gap-2 text-slate-400 mb-1.5">
                  <Weight size={14} />
                  <p className="text-xs uppercase tracking-wide">Weight / ETA</p>
                </div>
                <p className="text-sm font-medium text-slate-900">
                  {shipment.weightKg ? `${shipment.weightKg} kg` : "—"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Est. {formatDate(shipment.estimatedDelivery)}
                </p>
              </div>
            </div>

            {/* History timeline */}
            <div className="bg-surface-card rounded-card shadow-card border border-gray-100 p-6">
              <h3 className="font-display text-base text-slate-900 mb-4">History</h3>
              {history.length === 0 && (
                <p className="text-sm text-slate-400">No history events recorded yet.</p>
              )}
              <ol className="space-y-4">
                {history.map((entry, i) => (
                  <li key={entry.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span
                        className="h-2.5 w-2.5 rounded-full mt-1.5"
                        style={{ backgroundColor: STATUS_META[entry.status].color }}
                      />
                      {i < history.length - 1 && <span className="w-px flex-1 bg-gray-200 mt-1" />}
                    </div>
                    <div className="pb-4">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={entry.status} />
                        <span className="text-xs text-slate-400">{formatDateTime(entry.timestamp)}</span>
                      </div>
                      {entry.location && (
                        <p className="text-sm text-slate-600 mt-1">{entry.location}</p>
                      )}
                      {entry.note && <p className="text-xs text-slate-400 mt-0.5">{entry.note}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
