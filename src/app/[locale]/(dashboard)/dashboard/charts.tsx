"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface MonthlyData {
  month: number;
  debts: number;
  payments: number;
}

export function DashboardCharts({ data }: { data: MonthlyData[] }) {
  const months = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  const chartData = data.map((d) => ({
    name: months[d.month - 1] || d.month,
    الديون: d.debts,
    المدفوعات: d.payments,
  }));

  if (chartData.length === 0) {
    return <p className="text-muted-foreground text-sm">لا توجد بيانات شهرية بعد</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
        <XAxis dataKey="name" className="text-xs" />
        <YAxis className="text-xs" />
        <Tooltip />
        <Bar dataKey="الديون" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        <Bar dataKey="المدفوعات" fill="#22c55e" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
