import { useAdminStats, useOrders } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, ShoppingCart, Package, Users, TrendingUp, ArrowUpRight } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { Link } from "react-router-dom";

const PIE_DATA = [
  { name: "Apple", value: 45, color: "#3b82f6" },
  { name: "Samsung", value: 30, color: "#0ea5e9" },
  { name: "Google", value: 15, color: "#6366f1" },
  { name: "Others", value: 10, color: "#94a3b8" },
];

const STATUS_COLORS: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Processing: "bg-blue-100 text-blue-800",
  Shipped: "bg-indigo-100 text-indigo-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

export function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: orders, isLoading: ordersLoading } = useOrders();

  const statCards = [
    { label: "Total Revenue", value: `$${stats?.revenue.toLocaleString()}`, change: stats?.revenueGrowth, icon: DollarSign, color: "text-blue-600 bg-blue-50" },
    { label: "Total Orders", value: stats?.orders, change: stats?.ordersGrowth, icon: ShoppingCart, color: "text-violet-600 bg-violet-50" },
    { label: "Inventory Items", value: stats?.inventory, change: stats?.inventoryStatus, icon: Package, color: "text-emerald-600 bg-emerald-50" },
    { label: "Active Customers", value: stats?.activeCustomers, change: stats?.customersGrowth, icon: Users, color: "text-amber-600 bg-amber-50" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="shadow-sm border-border/60">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">
                    {statsLoading ? <span className="h-7 w-24 bg-muted rounded animate-pulse block" /> : stat.value}
                  </p>
                  {stat.change && (
                    <p className="text-xs text-emerald-600 flex items-center gap-0.5 mt-1 font-medium">
                      <TrendingUp className="w-3 h-3" /> {stat.change}
                    </p>
                  )}
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Revenue Overview</CardTitle>
            <p className="text-xs text-muted-foreground">Monthly sales performance</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={stats?.salesData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
                <Area type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Brands Pie */}
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Sales by Brand</CardTitle>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={PIE_DATA} cx="50%" cy="45%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend iconType="circle" iconSize={8} formatter={(v) => <span className="text-xs text-muted-foreground">{v}</span>} />
                <Tooltip formatter={(v: number) => [`${v}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold">Recent Orders</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">Latest customer transactions</p>
          </div>
          <Link to="/admin/orders" className="text-xs text-primary font-medium flex items-center gap-1 hover:underline">
            View all <ArrowUpRight className="w-3 h-3" />
          </Link>
        </CardHeader>
        <CardContent>
          {ordersLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-10 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 font-semibold text-muted-foreground">Order</th>
                    <th className="pb-3 font-semibold text-muted-foreground">Customer</th>
                    <th className="pb-3 font-semibold text-muted-foreground">Date</th>
                    <th className="pb-3 font-semibold text-muted-foreground">Amount</th>
                    <th className="pb-3 font-semibold text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders?.slice(0, 5).map(order => (
                    <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-3 font-medium text-primary">{order.id}</td>
                      <td className="py-3 text-foreground">{order.customerName}</td>
                      <td className="py-3 text-muted-foreground">{new Date(order.date).toLocaleDateString()}</td>
                      <td className="py-3 font-semibold">${order.total.toLocaleString()}</td>
                      <td className="py-3">
                        <Badge className={`${STATUS_COLORS[order.status] || ''} border-none text-xs font-semibold`}>
                          {order.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
