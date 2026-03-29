import { useState } from "react";
import { useOrders, useUpdateOrderStatus } from "@/hooks/use-mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ShoppingCart, Clock, Truck, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  Processing: "bg-blue-100 text-blue-800 border-blue-300",
  Shipped: "bg-indigo-100 text-indigo-800 border-indigo-300",
  Delivered: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Cancelled: "bg-red-100 text-red-800 border-red-300",
};
const PAYMENT_COLORS: Record<string, string> = {
  "bKash": "text-pink-700", "Nagad": "text-orange-600",
  "Bank Transfer": "text-blue-700", "Cash on Delivery": "text-slate-600",
};

export function AdminOrders() {
  const { data: orders, isLoading } = useOrders();
  const { mutate: updateStatus } = useUpdateOrderStatus();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = (orders ?? []).filter(o =>
    (statusFilter === "all" || o.status === statusFilter) &&
    (o.id.toLowerCase().includes(search.toLowerCase()) ||
     o.customerName.toLowerCase().includes(search.toLowerCase()) ||
     o.phone.toLowerCase().includes(search.toLowerCase()))
  );

  const totalRevenue = (orders ?? []).filter(o => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);

  const statusCounts = [
    { label: "Pending", icon: Clock, color: "text-yellow-600 bg-yellow-50", count: orders?.filter(o => o.status === "Pending").length ?? 0 },
    { label: "Processing", icon: ShoppingCart, color: "text-blue-600 bg-blue-50", count: orders?.filter(o => o.status === "Processing").length ?? 0 },
    { label: "Shipped", icon: Truck, color: "text-indigo-600 bg-indigo-50", count: orders?.filter(o => o.status === "Shipped").length ?? 0 },
    { label: "Delivered", icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50", count: orders?.filter(o => o.status === "Delivered").length ?? 0 },
    { label: "Cancelled", icon: XCircle, color: "text-red-600 bg-red-50", count: orders?.filter(o => o.status === "Cancelled").length ?? 0 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="text-muted-foreground text-sm">Manage and track all customer orders</p>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-6 gap-3">
        {statusCounts.map(s => (
          <button
            key={s.label}
            onClick={() => setStatusFilter(statusFilter === s.label ? "all" : s.label)}
            className={cn(
              "rounded-2xl border p-4 text-center transition-all hover:shadow-md",
              statusFilter === s.label ? "border-primary bg-primary text-primary-foreground shadow-md" : "border-border/60 bg-white"
            )}
          >
            <s.icon className={cn("w-5 h-5 mx-auto mb-1.5", statusFilter === s.label ? "text-primary-foreground" : s.color.split(" ")[0])} />
            <p className={cn("text-2xl font-black mb-0.5", statusFilter === s.label ? "text-primary-foreground" : "")}>{s.count}</p>
            <p className={cn("text-[11px] font-semibold", statusFilter === s.label ? "text-primary-foreground/80" : "text-muted-foreground")}>{s.label}</p>
          </button>
        ))}
        <div className="rounded-2xl border border-border/60 bg-white p-4 text-center">
          <ShoppingCart className="w-5 h-5 mx-auto mb-1.5 text-slate-500" />
          <p className="text-lg font-black mb-0.5">৳{(totalRevenue / 100000).toFixed(1)}L</p>
          <p className="text-[11px] font-semibold text-muted-foreground">Total Revenue</p>
        </div>
      </div>

      {/* Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by order ID, customer or phone..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="sm:w-44 bg-muted/30"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">{[1,2,3,4].map(i => <div key={i} className="h-14 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y border-border bg-muted/20">
                    {["Order ID", "Date", "Customer", "Phone", "Address", "Items", "Payment", "Total", "Status", "Action"].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(order => (
                    <tr key={order.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 font-bold text-primary text-xs">{order.id}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString("en-GB")}</td>
                      <td className="px-4 py-3 font-semibold text-sm">{order.customerName}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{order.phone}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground max-w-32 truncate">{order.address}</td>
                      <td className="px-4 py-3 text-sm">{order.items}</td>
                      <td className="px-4 py-3 text-xs font-semibold">
                        <span className={PAYMENT_COLORS[order.paymentMethod] || "text-slate-600"}>{order.paymentMethod}</span>
                      </td>
                      <td className="px-4 py-3 font-black text-sm">৳{order.total.toLocaleString("en-BD")}</td>
                      <td className="px-4 py-3">
                        <Badge className={cn("border text-[11px] font-semibold whitespace-nowrap", STATUS_COLORS[order.status])}>{order.status}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        {order.status === "Pending" && (
                          <Button size="sm" variant="outline" className="text-xs h-7 rounded-lg" onClick={() => updateStatus({ id: order.id, status: "Processing" })}>
                            Process
                          </Button>
                        )}
                        {order.status === "Processing" && (
                          <Button size="sm" variant="outline" className="text-xs h-7 rounded-lg" onClick={() => updateStatus({ id: order.id, status: "Shipped" })}>
                            Ship
                          </Button>
                        )}
                        {order.status === "Shipped" && (
                          <Button size="sm" className="text-xs h-7 rounded-lg bg-emerald-600 hover:bg-emerald-700" onClick={() => updateStatus({ id: order.id, status: "Delivered" })}>
                            Deliver
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground text-sm">No orders match your search.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
