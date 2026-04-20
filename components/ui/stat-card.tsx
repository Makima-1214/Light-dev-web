"use client";

import { TrendingUp, Users } from "lucide-react";

export function StatCard({ title, value, change }) {
  return (
    <div className="border border-foreground/10 bg-background p-6 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-foreground/40">{title}</span>
        <Users className="w-4 h-4 text-foreground/20" />
      </div>
      <span className="text-3xl font-light tracking-tight">{value}</span>
      <div className="text-[10px] text-green-500 mt-1">{change} vs last month</div>
    </div>
  );
}