import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Search, Package, Truck, CheckCircle2, Clock } from "lucide-react";

const MOCK_ORDERS: Record<string, {
  id: string; status: string; date: string; items: string[];
  steps: { label: string; done: boolean; date?: string }[];
}> = {
  "ORD-9932": {
    id: "ORD-9932",
    status: "Shipped",
    date: "March 15, 2026",
    items: ["iPhone 15 Pro Max (256GB)"],
    steps: [
      { label: "Order Placed", done: true, date: "Mar 15, 2:30 PM" },
      { label: "Payment Confirmed", done: true, date: "Mar 15, 2:31 PM" },
      { label: "Packed & Dispatched", done: true, date: "Mar 16, 9:00 AM" },
      { label: "In Transit", done: true, date: "Mar 17, 11:00 AM" },
      { label: "Delivered", done: false },
    ]
  },
  "ORD-9934": {
    id: "ORD-9934",
    status: "Delivered",
    date: "March 14, 2026",
    items: ["iPhone 13 Pro (128GB) - Grade A"],
    steps: [
      { label: "Order Placed", done: true, date: "Mar 14, 9:15 AM" },
      { label: "Payment Confirmed", done: true, date: "Mar 14, 9:16 AM" },
      { label: "Packed & Dispatched", done: true, date: "Mar 14, 3:00 PM" },
      { label: "In Transit", done: true, date: "Mar 15, 8:00 AM" },
      { label: "Delivered", done: true, date: "Mar 16, 2:30 PM" },
    ]
  },
};

export function OrderTracking() {
  const [orderNumber, setOrderNumber] = useState("");
  const [order, setOrder] = useState<typeof MOCK_ORDERS[string] | null | undefined>(undefined);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setOrder(MOCK_ORDERS[orderNumber.trim()] ?? null);
  };

  const statusColors: Record<string, string> = {
    Pending: "bg-yellow-100 text-yellow-800",
    Processing: "bg-blue-100 text-blue-800",
    Shipped: "bg-indigo-100 text-indigo-800",
    Delivered: "bg-green-100 text-green-800",
    Cancelled: "bg-red-100 text-red-800",
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="text-center mb-10">
        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
          <Truck className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
        <p className="text-muted-foreground">Enter your order number to see the latest status and delivery details.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <div className="flex-1">
          <Input
            placeholder="e.g. ORD-9932"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="h-12 bg-slate-50 text-base"
          />
        </div>
        <Button type="submit" size="lg" className="h-12 px-6 rounded-xl shadow-md">
          <Search className="w-4 h-4 mr-2" /> Track
        </Button>
      </form>

      {order === null && (
        <div className="text-center py-12 border-2 border-dashed border-border rounded-2xl">
          <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <h3 className="font-bold text-lg mb-1">Order not found</h3>
          <p className="text-muted-foreground text-sm">Please check your order number and try again. Try "ORD-9932".</p>
        </div>
      )}

      {order && (
        <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-border bg-slate-50">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Order Number</div>
                <div className="font-bold text-xl">{order.id}</div>
                <div className="text-sm text-muted-foreground mt-1">Placed on {order.date}</div>
              </div>
              <Badge className={`${statusColors[order.status] || ''} border-none px-3 py-1.5 font-semibold text-sm`}>
                {order.status}
              </Badge>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="text-sm font-semibold mb-1">Items</div>
              {order.items.map(item => (
                <div key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                  <Package className="w-3.5 h-3.5" /> {item}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6">
            <h3 className="font-semibold mb-6">Delivery Progress</h3>
            <div className="space-y-4">
              {order.steps.map((step, idx) => (
                <div key={step.label} className="flex gap-4 items-start">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                      step.done
                        ? "bg-primary border-primary text-white"
                        : "bg-white border-border text-muted-foreground"
                    }`}>
                      {step.done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    {idx < order.steps.length - 1 && (
                      <div className={`w-0.5 h-8 mt-1 rounded ${step.done ? 'bg-primary/30' : 'bg-border'}`} />
                    )}
                  </div>
                  <div className="pb-4">
                    <div className={`font-medium text-sm ${step.done ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.label}
                    </div>
                    {step.date && (
                      <div className="text-xs text-muted-foreground mt-0.5">{step.date}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
