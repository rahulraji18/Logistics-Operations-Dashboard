"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ShipmentTable from "@/components/ShipmentTable";
import Pagination from "@/components/Pagination";
import { getShipments } from "@/lib/api";
import type { Shipment, ShipmentQueryParams, ShipmentStatus } from "@/types";

const STATUS_OPTIONS: { value: ShipmentStatus | ""; label: string }[] = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "in_transit", label: "In transit" },
  { value: "delivered", label: "Delivered" },
  { value: "delayed", label: "Delayed" },
  { value: "cancelled", label: "Cancelled" },
];

const LIMIT = 10;

export default function ShipmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<ShipmentStatus | "">("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"ASC" | "DESC">("DESC");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Debounce search input so we don't hit the API on every keystroke
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status]);

  const params: ShipmentQueryParams = useMemo(
    () => ({ page, limit: LIMIT, search: debouncedSearch, status, sortBy, order }),
    [page, debouncedSearch, status, sortBy, order]
  );

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await getShipments(params);
        if (!cancelled) {
          setShipments(res.data);
          setTotal(res.meta.total);
          setTotalPages(res.meta.totalPages);
        }
      } catch (err) {
        if (!cancelled) setError("Couldn't load shipments. Check that the API server is running.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [params]);

  const handleSort = useCallback(
    (field: string) => {
      if (sortBy === field) {
        setOrder((o) => (o === "ASC" ? "DESC" : "ASC"));
      } else {
        setSortBy(field);
        setOrder("ASC");
      }
    },
    [sortBy]
  );

  return (
    <div>
      <PageHeader title="Shipments" subtitle="Search, filter, and track every shipment in the network" />

      <div className="p-6 md:p-8 space-y-4">
        {error && (
          <div className="bg-red-50 text-route-delayed text-sm rounded-lg px-4 py-3">{error}</div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by tracking #, customer, or destination"
              className="w-full rounded-lg border border-gray-200 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-route-primary focus:ring-1 focus:ring-route-primary outline-none transition bg-surface-card"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ShipmentStatus | "")}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-slate-900 bg-surface-card focus:border-route-primary focus:ring-1 focus:ring-route-primary outline-none transition"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-surface-card rounded-card shadow-card border border-gray-100">
          <ShipmentTable
            shipments={shipments}
            sortBy={sortBy}
            order={order}
            onSort={handleSort}
            isLoading={isLoading}
          />
          <Pagination page={page} totalPages={totalPages} total={total} limit={LIMIT} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}
