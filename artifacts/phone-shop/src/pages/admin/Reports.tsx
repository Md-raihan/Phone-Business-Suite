import { useAdminStats } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from "recharts";
import { TrendingUp, TrendingDown, BarChart3, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

const TOP_PRODUCTS = [
  { name: "iPhone 15 Pro Max", brand: "Apple", sold: 48, revenue: 6480000 },
  { name: "Samsung S24 Ultra", brand: "Samsung", sold: 41, revenue: 5945000 },
  { name: "Xiaomi 14 Pro", brand: "Xiaomi", sold: 67, revenue: 4824000 },
  { name: "Realme 12 Pro+ 5G", brand: "Realme", sold: 89, revenue: 3382000 },
  { name: "OnePlus 12", brand: "OnePlus", sold: 33, revenue: 2904000 },
  { name: "OPPO Reno 11 Pro", brand: "OPPO", sold: 52, revenue: 2860000 },
  { name: "Samsung Galaxy A55", brand: "Samsung", sold: 94, revenue: 4888000 },
];

const MONTHLY_PROFIT = [
  { month: "Oct", profit: 218000 },
  { month: "Nov", profit: 295000 },
  { month: "Dec", profit: 442000 },
  { month: "Jan", profit: 272000 },
  { month: "Feb", profit: 336000 },
  { month: "Mar", profit: 398000 },
];

export function AdminReports() {
  const { data: stats, isLoading } = useAdminStats();
  const [period, setPeriod] = useState("6m");

  const totalRevenue = stats?.salesData.reduce((s, d) => s + d.revenue, 0) ?? 0;
  const totalCost = stats?.salesData.reduce((s, d) => s + d.cost, 0) ?? 0;
  const totalProfit = totalRevenue - totalCost;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground text-sm">Business performance overview — BDT (৳)</p>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-36 bg-muted/30">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3m">Last 3 Months</SelectItem>
            <SelectItem value="6m">Last 6 Months</SelectItem>
            <SelectItem value="1y">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: "৳" + (totalRevenue / 100000).toFixed(1) + "L", trend: "+18%", up: true, icon: DollarSign, color: "text-blue-600 bg-blue-50" },
          { label: "Total Cost", value: "৳" + (totalCost / 100000).toFixed(1) + "L", trend: "+14%", up: false, icon: TrendingDown, color: "text-rose-600 bg-rose-50" },
          { label: "Gross Profit", value: "৳" + (totalProfit / 100000).toFixed(1) + "L", trend: "+24%", up: true, icon: TrendingUp, color: "text-emerald-600 bg-emerald-50" },
          { label: "Profit Margin", value: totalRevenue ? Math.round((totalProfit / totalRevenue) * 100) + "%" : "--", trend: "32% avg", up: true, icon: BarChart3, color: "text-violet-600 bg-violet-50" },
        ].map(s => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-2">
                <p className="text-xs text-muted-foreground font-medium">{s.label}</p>
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0", s.color)}>
                  <s.icon className="w-4 h-4" />
                </div>
              </div>
              {isLoading ? <div className="h-7 w-24 bg-muted rounded animate-pulse" /> : (
                <p className="text-2xl font-black">{s.value}</p>
              )}
              <p className={cn("text-xs font-semibold mt-1 flex items-center gap-1", s.up ? "text-emerald-600" : "text-rose-600")}>
                {s.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {s.trend} vs prev period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue & Cost Chart */}
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Monthly Revenue vs Cost</CardTitle>
            <p className="text-xs text-muted-foreground">BDT (৳) — Last 6 months</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={stats?.salesData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => "৳" + (v / 1000) + "K"} />
                <Tooltip formatter={(v: number) => ["৳" + v.toLocaleString("en-BD"), ""]} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue" />
                <Bar dataKey="cost" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Cost" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Monthly Gross Profit</CardTitle>
            <p className="text-xs text-muted-foreground">Profit trend — BDT (৳)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={MONTHLY_PROFIT}>
                <defs>
                  <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => "৳" + (v / 1000) + "K"} />
                <Tooltip formatter={(v: number) => ["৳" + v.toLocaleString("en-BD"), "Profit"]} />
                <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fill="url(#gradProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Brand + Category breakdown */}
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Sales by Brand</CardTitle>
            <p className="text-xs text-muted-foreground">Revenue share this period</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={stats?.brandSales} cx="50%" cy="42%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {stats?.brandSales.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Legend iconType="circle" iconSize={7} formatter={v => <span className="text-xs text-muted-foreground">{v}</span>} />
                <Tooltip formatter={(v: number) => [`${v}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Sales by Category</CardTitle>
            <p className="text-xs text-muted-foreground">Volume breakdown</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={stats?.categorySales}
                  cx="50%" cy="42%" innerRadius={55} outerRadius={80}
                  dataKey="value" paddingAngle={3}
                >
                  {["#3b82f6", "#10b981", "#f59e0b", "#6366f1"].map((color, i) => (
                    <Cell key={i} fill={color} />
                  ))}
                </Pie>
                <Legend iconType="circle" iconSize={7} formatter={v => <span className="text-xs text-muted-foreground">{v}</span>} />
                <Tooltip formatter={(v: number) => [`${v}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Products Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Top Selling Products</CardTitle>
          <p className="text-xs text-muted-foreground">Ranked by revenue this period</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-border bg-muted/20">
                  {["#", "Product", "Brand", "Units Sold", "Revenue (BDT)", "Share"].map(h => (
                    <th key={h} className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {TOP_PRODUCTS.sort((a, b) => b.revenue - a.revenue).map((p, i) => {
                  const maxRev = TOP_PRODUCTS.reduce((m, x) => Math.max(m, x.revenue), 0);
                  return (
                    <tr key={p.name} className="hover:bg-muted/20 transition-colors">
                      <td className="px-5 py-3 font-bold text-muted-foreground">#{i + 1}</td>
                      <td className="px-5 py-3 font-semibold text-sm">{p.name}</td>
                      <td className="px-5 py-3 text-muted-foreground text-sm">{p.brand}</td>
                      <td className="px-5 py-3 font-bold">{p.sold}</td>
                      <td className="px-5 py-3 font-black text-sm">৳{p.revenue.toLocaleString("en-BD")}</td>
                      <td className="px-5 py-3 w-32">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${(p.revenue / maxRev) * 100}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-muted-foreground w-8 text-right">
                            {Math.round((p.revenue / maxRev) * 100)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
