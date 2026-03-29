import { useState } from "react";
import { usePurchases } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, ShoppingBag, TrendingUp, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  Completed: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Pending: "bg-amber-100 text-amber-800 border-amber-300",
  Cancelled: "bg-red-100 text-red-800 border-red-300",
};

const SUPPLIERS = ["MobileWorld Distributor", "Apple BD Authorized", "Xiaomi Bangladesh", "Realme BD Distributor", "OPPO BD Official", "OnePlus BD", "Vivo BD Distributor", "Accessory Hub BD", "Other"];

export function AdminPurchases() {
  const { data: purchases, isLoading } = usePurchases();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const filtered = (purchases ?? []).filter(p =>
    (statusFilter === "all" || p.status === statusFilter) &&
    (p.supplier.toLowerCase().includes(search.toLowerCase()) ||
     p.items.toLowerCase().includes(search.toLowerCase()) ||
     p.invoiceNo.toLowerCase().includes(search.toLowerCase()))
  );

  const totalSpend = (purchases ?? []).filter(p => p.status === "Completed").reduce((s, p) => s + p.total, 0);
  const pendingOrders = (purchases ?? []).filter(p => p.status === "Pending");
  const pendingValue = pendingOrders.reduce((s, p) => s + p.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Purchases</h1>
          <p className="text-muted-foreground text-sm">Supplier purchase orders and procurement tracking</p>
        </div>
        <Button className="gap-2 rounded-xl shadow-sm w-fit" onClick={() => setShowForm(!showForm)}>
          {showForm ? <><X className="w-4 h-4" /> Cancel</> : <><Plus className="w-4 h-4" /> New Purchase Order</>}
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Purchases", value: purchases?.length ?? 0, icon: ShoppingBag, color: "text-blue-600 bg-blue-50", sub: "all time" },
          { label: "Total Spend (MTD)", value: "৳" + (totalSpend / 100000).toFixed(1) + "L", icon: TrendingUp, color: "text-emerald-600 bg-emerald-50", sub: "completed orders" },
          { label: "Pending Orders", value: pendingOrders.length, icon: Clock, color: "text-amber-600 bg-amber-50", sub: "awaiting delivery" },
          { label: "Pending Value", value: "৳" + (pendingValue / 1000).toFixed(0) + "K", icon: ShoppingBag, color: "text-violet-600 bg-violet-50", sub: "outstanding" },
        ].map(s => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", s.color)}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-black">{s.value}</p>
                <p className="text-[10px] text-muted-foreground">{s.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Purchase Order Form */}
      {showForm && (
        <Card className="border-blue-200 bg-blue-50/30 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold text-blue-900">New Purchase Order</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm font-semibold">Supplier *</Label>
                <Select>
                  <SelectTrigger className="mt-1.5 bg-white h-10"><SelectValue placeholder="Select supplier" /></SelectTrigger>
                  <SelectContent>{SUPPLIERS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-semibold">Invoice No *</Label>
                <Input placeholder="e.g. INV-2026-001" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Purchase Date *</Label>
                <Input type="date" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Quantity *</Label>
                <Input type="number" placeholder="0" min="1" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Total Amount (৳) *</Label>
                <Input type="number" placeholder="0" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Status</Label>
                <Select>
                  <SelectTrigger className="mt-1.5 bg-white h-10"><SelectValue placeholder="Select status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <Label className="text-sm font-semibold">Items Description *</Label>
                <Textarea placeholder="e.g. Samsung Galaxy S24 Ultra x5, iPhone 15 Pro Max x3..." className="mt-1.5 bg-white resize-none" rows={2} />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <Button className="rounded-xl px-6">Save Purchase Order</Button>
              <Button variant="outline" className="rounded-xl" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by supplier, invoice or items..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-2">
              {["all", "Completed", "Pending", "Cancelled"].map(s => (
                <Button key={s} size="sm" variant={statusFilter === s ? "default" : "outline"} className="rounded-xl text-xs h-9" onClick={() => setStatusFilter(s)}>
                  {s === "all" ? "All" : s}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y border-border bg-muted/20">
                    {["PO ID", "Date", "Supplier", "Items", "Qty", "Invoice No", "Total (BDT)", "Status"].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(p => (
                    <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 font-semibold text-primary text-xs">{p.id}</td>
                      <td className="px-4 py-3 text-muted-foreground text-xs">{p.date}</td>
                      <td className="px-4 py-3 font-medium text-sm">{p.supplier}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground max-w-48 truncate">{p.items}</td>
                      <td className="px-4 py-3 font-semibold text-sm">{p.quantity}</td>
                      <td className="px-4 py-3 text-xs font-mono text-muted-foreground">{p.invoiceNo}</td>
                      <td className="px-4 py-3 font-black text-sm">৳{p.total.toLocaleString("en-BD")}</td>
                      <td className="px-4 py-3">
                        <Badge className={cn("border text-[11px] font-semibold", STATUS_COLORS[p.status])}>{p.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground text-sm">No purchase orders found.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
