"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { AnalyticsPoint } from "@/types";

export default function AnalyticsChart({ data }: { data: AnalyticsPoint[] }) {
  return (
    <div className="bg-surface-card rounded-card shadow-card border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-base text-slate-900">Delivery performance</h3>
          <p className="text-xs text-slate-400">Shipments by status over time</p>
        </div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="delivered" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F9E8E" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#0F9E8E" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="inTransit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F2994A" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#F2994A" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="delayed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E5484D" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#E5484D" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F3" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: "#98A2B3" }}
              axisLine={{ stroke: "#EEF0F3" }}
              tickLine={false}
            />
            <YAxis tick={{ fontSize: 11, fill: "#98A2B3" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #EEF0F3",
                fontSize: 12,
                fontFamily: "var(--font-body)",
              }}
            />
            <Area
              type="monotone"
              dataKey="delivered"
              stroke="#0F9E8E"
              strokeWidth={2}
              fill="url(#delivered)"
              name="Delivered"
            />
            <Area
              type="monotone"
              dataKey="inTransit"
              stroke="#F2994A"
              strokeWidth={2}
              fill="url(#inTransit)"
              name="In transit"
            />
            <Area
              type="monotone"
              dataKey="delayed"
              stroke="#E5484D"
              strokeWidth={2}
              fill="url(#delayed)"
              name="Delayed"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
