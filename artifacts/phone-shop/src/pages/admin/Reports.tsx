import { useAdminStats } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, AreaChart, Area
} from "recharts";

const WEEKLY_DATA = [
  { day: "Mon", orders: 12, revenue: 14400, returns: 1 },
  { day: "Tue", orders: 18, revenue: 21600, returns: 0 },
  { day: "Wed", orders: 9, revenue: 10800, returns: 2 },
  { day: "Thu", orders: 22, revenue: 26400, returns: 1 },
  { day: "Fri", orders: 31, revenue: 37200, returns: 0 },
  { day: "Sat", orders: 28, revenue: 33600, returns: 3 },
  { day: "Sun", orders: 15, revenue: 18000, returns: 1 },
];

const BRAND_DATA = [
  { brand: "Apple", revenue: 65000, units: 58 },
  { brand: "Samsung", revenue: 38000, units: 34 },
  { brand: "Google", revenue: 18000, units: 19 },
  { brand: "Others", revenue: 5000, units: 9 },
];

export function AdminReports() {
  const { data: stats } = useAdminStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reports & Analytics</h1>
        <p className="text-muted-foreground text-sm">Business performance insights and trends</p>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Monthly Revenue", value: `$${stats?.revenue.toLocaleString() || "—"}`, sub: "vs last month" },
          { label: "Orders This Month", value: stats?.orders || "—", sub: "avg 11/day" },
          { label: "Avg Order Value", value: "$364", sub: "+12% vs last month" },
          { label: "Return Rate", value: "1.8%", sub: "-0.3% vs last month" },
        ].map(stat => (
          <Card key={stat.label} className="shadow-sm border-border/60">
            <CardContent className="p-5">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly Orders vs Revenue */}
      <Card className="shadow-sm border-border/60">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Weekly Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={WEEKLY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} dot={false} name="Orders" />
              <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={false} name="Revenue ($)" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Brand Revenue */}
        <Card className="shadow-sm border-border/60">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Revenue by Brand</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={BRAND_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <YAxis dataKey="brand" type="category" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={60} />
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card className="shadow-sm border-border/60">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Monthly Sales Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={stats?.salesData}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, "Sales"]} />
                <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={2} fill="url(#grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
