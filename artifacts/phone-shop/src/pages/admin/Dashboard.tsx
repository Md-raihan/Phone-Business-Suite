import { useAdminStats, useOrders, useProducts } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Package, Warehouse, AlertTriangle, ShoppingCart, TrendingUp,
  Smartphone, DollarSign, ArrowUpRight, ArrowUp, ArrowDown
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar
} from "recharts";

const STATUS_COLORS: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Processing: "bg-blue-100 text-blue-800 border-blue-200",
  Shipped: "bg-indigo-100 text-indigo-800 border-indigo-200",
  Delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
};

function fmt(n: number) {
  if (n >= 10_00_000) return "৳" + (n / 10_00_000).toFixed(1) + "L";
  if (n >= 1000) return "৳" + (n / 1000).toFixed(0) + "K";
  return "৳" + n;
}

export function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: orders, isLoading: ordersLoading } = useOrders();
  const { data: products } = useProducts();

  const lowStockItems = products?.filter(p => p.stock > 0 && p.stock < 8) ?? [];

  const statCards = [
    {
      label: "Total Products",
      value: statsLoading ? null : stats?.totalProducts,
      sub: "in catalog",
      icon: Package,
      color: "text-blue-600 bg-blue-50 border-blue-100",
      trend: "+3 this month",
      up: true,
    },
    {
      label: "Total Stock",
      value: statsLoading ? null : stats?.totalStock + " units",
      sub: "across all SKUs",
      icon: Warehouse,
      color: "text-violet-600 bg-violet-50 border-violet-100",
      trend: "Updated today",
      up: true,
    },
    {
      label: "Low Stock Alerts",
      value: statsLoading ? null : stats?.lowStock,
      sub: "items below threshold",
      icon: AlertTriangle,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      trend: "Needs restocking",
      up: false,
      alert: true,
    },
    {
      label: "Orders Today",
      value: statsLoading ? null : stats?.todayOrders,
      sub: "new orders",
      icon: ShoppingCart,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      trend: "+2 vs yesterday",
      up: true,
    },
    {
      label: "Sales Today",
      value: statsLoading ? null : fmt(stats?.salesToday ?? 0),
      sub: "revenue today",
      icon: DollarSign,
      color: "text-teal-600 bg-teal-50 border-teal-100",
      trend: "+18% vs yesterday",
      up: true,
    },
    {
      label: "Used Phones in Stock",
      value: statsLoading ? null : stats?.usedInStock + " units",
      sub: "refurbished devices",
      icon: Smartphone,
      color: "text-rose-600 bg-rose-50 border-rose-100",
      trend: "5 listed this week",
      up: true,
    },
    {
      label: "Profit This Month",
      value: statsLoading ? null : fmt(stats?.profitMTD ?? 0),
      sub: `Margin: ${stats?.profitMargin ?? "--"}`,
      icon: TrendingUp,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
      trend: "+12% vs last month",
      up: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Welcome back, Admin. Here's today's overview.</p>
        </div>
        <div className="text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border">
          March 29, 2026 · PhoneHub BD
        </div>
      </div>

      {/* 7 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className={cn("border shadow-sm relative overflow-hidden", stat.alert && stat.value !== 0 ? "border-amber-300 bg-amber-50/30" : "border-border/60")}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm text-muted-foreground font-medium leading-tight">{stat.label}</p>
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center border shrink-0", stat.color)}>
                  <stat.icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mb-1">
                {stat.value === null || stat.value === undefined ? (
                  <div className="h-8 w-24 bg-muted rounded animate-pulse" />
                ) : (
                  <p className="text-2xl font-black text-foreground">{stat.value}</p>
                )}
              </div>
              <p className="text-xs text-muted-foreground mb-1.5">{stat.sub}</p>
              <div className={cn("text-xs font-semibold flex items-center gap-1", stat.up ? "text-emerald-600" : "text-amber-600")}>
                {stat.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                {stat.trend}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Revenue + Cost Chart */}
        <Card className="lg:col-span-2 shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Revenue vs Cost</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">Last 6 months — BDT (৳)</p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-blue-500 inline-block" />Revenue</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-rose-400 inline-block" />Cost</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={stats?.salesData}>
                <defs>
                  <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => "৳" + (v / 1000) + "K"} />
                <Tooltip formatter={(v: number) => ["৳" + v.toLocaleString("en-BD"), ""]} />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#gradRev)" />
                <Area type="monotone" dataKey="cost" stroke="#f43f5e" strokeWidth={2} fill="url(#gradCost)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Brand Sales Pie */}
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Sales by Brand</CardTitle>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={stats?.brandSales} cx="50%" cy="42%" innerRadius={52} outerRadius={78} dataKey="value" paddingAngle={3}>
                  {stats?.brandSales.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Legend iconType="circle" iconSize={7} formatter={v => <span className="text-[11px] text-muted-foreground">{v}</span>} />
                <Tooltip formatter={(v: number) => [`${v}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Recent Orders + Low Stock */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 shadow-sm border-border/60">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold">Recent Orders</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">Latest customer transactions</p>
            </div>
            <Link to="/admin/orders" className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {ordersLoading ? (
              <div className="p-6 space-y-3">{[1,2,3].map(i => <div key={i} className="h-10 bg-muted rounded animate-pulse" />)}</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-y border-border bg-muted/30">
                      <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground text-xs">Order ID</th>
                      <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground text-xs">Customer</th>
                      <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground text-xs">Amount</th>
                      <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground text-xs">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {orders?.slice(0, 6).map(order => (
                      <tr key={order.id} className="hover:bg-muted/20 transition-colors">
                        <td className="px-5 py-3 font-semibold text-primary text-xs">{order.id}</td>
                        <td className="px-5 py-3 text-foreground text-sm">{order.customerName}</td>
                        <td className="px-5 py-3 font-bold text-sm">৳{order.total.toLocaleString("en-BD")}</td>
                        <td className="px-5 py-3">
                          <Badge className={cn("border text-[11px] font-semibold", STATUS_COLORS[order.status])}>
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

        {/* Low Stock Alerts */}
        <Card className="shadow-sm border-amber-200 bg-amber-50/20">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" /> Low Stock
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">{lowStockItems.length} items need restocking</p>
            </div>
            <Link to="/admin/inventory" className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
              Manage <ArrowUpRight className="w-3 h-3" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-amber-100">
              {lowStockItems.slice(0, 7).map(p => (
                <div key={p.id} className="flex items-center justify-between px-5 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate leading-tight">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.brand} · {p.storage}</p>
                  </div>
                  <div className={cn(
                    "shrink-0 ml-3 text-xs font-black px-2.5 py-1 rounded-full",
                    p.stock <= 3 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                  )}>
                    {p.stock} left
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
