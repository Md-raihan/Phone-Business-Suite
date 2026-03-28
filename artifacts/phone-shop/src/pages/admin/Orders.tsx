import { useState } from "react";
import { useOrders } from "@/hooks/use-mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Search, Eye, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

const STATUS_COLORS: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Processing: "bg-blue-100 text-blue-800",
  Shipped: "bg-indigo-100 text-indigo-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

export function AdminOrders() {
  const { data: orders, isLoading } = useOrders();
  const [search, setSearch] = useState("");

  const filtered = orders?.filter(o =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customerName.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="text-muted-foreground text-sm">Manage and track all customer orders</p>
      </div>

      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search orders..."
              className="pl-9 bg-muted/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">{[1,2,3,4,5].map(i => <div key={i} className="h-14 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-y border-border bg-muted/20">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Order ID</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Customer</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Date</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Items</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Total</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Status</th>
                    <th className="text-right px-6 py-3 font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(order => (
                    <tr key={order.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-6 py-4 font-medium text-primary">{order.id}</td>
                      <td className="px-6 py-4 font-medium text-foreground">{order.customerName}</td>
                      <td className="px-6 py-4 text-muted-foreground">{new Date(order.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-muted-foreground">{order.items} item{order.items > 1 ? "s" : ""}</td>
                      <td className="px-6 py-4 font-semibold">${order.total.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <Badge className={`${STATUS_COLORS[order.status] || ''} border-none text-xs font-semibold`}>
                          {order.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-primary">
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground">
                                <MoreHorizontal className="w-3.5 h-3.5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Mark as Processing</DropdownMenuItem>
                              <DropdownMenuItem>Mark as Shipped</DropdownMenuItem>
                              <DropdownMenuItem>Mark as Delivered</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Cancel Order</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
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
