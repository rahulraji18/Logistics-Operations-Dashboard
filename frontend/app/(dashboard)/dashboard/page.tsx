"use client";

import { useEffect, useState } from "react";
import { Package, Truck, CheckCircle2, AlertTriangle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import KPICard from "@/components/KPICard";
import AnalyticsChart from "@/components/AnalyticsChart";
import { getKPIs, getAnalytics } from "@/lib/api";
import type { AnalyticsPoint, KPIData } from "@/types";

export default function DashboardPage() {
  const [kpis, setKpis] = useState<KPIData | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsPoint[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const [k, a] = await Promise.all([getKPIs(), getAnalytics("30d")]);
        if (!cancelled) {
          setKpis(k);
          setAnalytics(a);
        }
      } catch (err) {
        if (!cancelled) setError("Couldn't load dashboard data. Check that the API server is running.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Overview of today's shipment operations" />

      <div className="p-6 md:p-8 space-y-6">
        {error && (
          <div className="bg-red-50 text-route-delayed text-sm rounded-lg px-4 py-3">{error}</div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            label="Total shipments"
            value={isLoading ? "—" : kpis?.totalShipments ?? 0}
            icon={Package}
            accent="primary"
          />
          <KPICard
            label="In transit"
            value={isLoading ? "—" : kpis?.inTransit ?? 0}
            icon={Truck}
            accent="transit"
          />
          <KPICard
            label="Delivered today"
            value={isLoading ? "—" : kpis?.deliveredToday ?? 0}
            icon={CheckCircle2}
            accent="delivered"
          />
          <KPICard
            label="Delayed"
            value={isLoading ? "—" : kpis?.delayed ?? 0}
            icon={AlertTriangle}
            accent="delayed"
            sublabel={
              !isLoading && kpis ? `${kpis.onTimeRate}% on-time rate overall` : undefined
            }
          />
        </div>

        <AnalyticsChart data={analytics} />
      </div>
    </div>
  );
}
