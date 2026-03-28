import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Eye } from "lucide-react";
import { useState } from "react";

const MOCK_PURCHASES = [
  { id: "PO-001", supplier: "Apple Authorized", date: "2026-03-10", items: 50, total: 59950, status: "Received" },
  { id: "PO-002", supplier: "Samsung Direct", date: "2026-03-12", items: 30, total: 38970, status: "In Transit" },
  { id: "PO-003", supplier: "Tech Wholesale Ltd", date: "2026-03-15", items: 20, total: 9980, status: "Received" },
  { id: "PO-004", supplier: "Refurb Pro", date: "2026-03-18", items: 15, total: 5250, status: "Pending" },
  { id: "PO-005", supplier: "Apple Authorized", date: "2026-03-25", items: 40, total: 47960, status: "Ordered" },
];

const statusColors: Record<string, string> = {
  Received: "bg-green-100 text-green-800",
  "In Transit": "bg-blue-100 text-blue-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Ordered: "bg-indigo-100 text-indigo-800",
  Cancelled: "bg-red-100 text-red-800",
};

export function AdminPurchases() {
  const [search, setSearch] = useState("");
  const filtered = MOCK_PURCHASES.filter(p =>
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.supplier.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Purchases</h1>
          <p className="text-muted-foreground text-sm">Track purchase orders and supplier deliveries</p>
        </div>
        <Button className="gap-2 rounded-lg"><Plus className="w-4 h-4" /> New Purchase Order</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Spent (MTD)", value: "$162,110" },
          { label: "Orders Placed", value: MOCK_PURCHASES.length.toString() },
          { label: "In Transit", value: MOCK_PURCHASES.filter(p => p.status === "In Transit").length.toString() },
          { label: "Pending Receipt", value: MOCK_PURCHASES.filter(p => p.status === "Pending" || p.status === "Ordered").length.toString() },
        ].map(stat => (
          <Card key={stat.label} className="shadow-sm border-border/60">
            <CardContent className="p-5">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search purchase orders..."
              className="pl-9 bg-muted/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-y border-border bg-muted/20">
                <tr>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">PO Number</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Supplier</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Date</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Units</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Total</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Status</th>
                  <th className="text-right px-6 py-3 font-semibold text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(po => (
                  <tr key={po.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4 font-medium text-primary">{po.id}</td>
                    <td className="px-6 py-4 font-medium text-foreground">{po.supplier}</td>
                    <td className="px-6 py-4 text-muted-foreground">{po.date}</td>
                    <td className="px-6 py-4 text-muted-foreground">{po.items} units</td>
                    <td className="px-6 py-4 font-semibold">${po.total.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <Badge className={`${statusColors[po.status] || ''} border-none text-xs font-semibold`}>
                        {po.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 float-right text-muted-foreground hover:text-primary">
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
