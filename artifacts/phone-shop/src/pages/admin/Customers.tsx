import { useState } from "react";
import { useCustomers } from "@/hooks/use-mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Search, Users, TrendingUp, Star, MapPin, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminCustomers() {
  const { data: customers, isLoading } = useCustomers();
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = (customers ?? []).filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.area.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = (customers ?? []).reduce((s, c) => s + c.totalSpent, 0);
  const avgOrder = customers?.length ? Math.round(totalRevenue / customers.reduce((s, c) => s + c.orders, 0)) : 0;
  const vip = (customers ?? []).filter(c => c.totalSpent >= 200000);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Customers</h1>
        <p className="text-muted-foreground text-sm">Manage your customer directory and purchase history</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: customers?.length ?? 0, icon: Users, color: "text-blue-600 bg-blue-50", sub: "registered" },
          { label: "Total Revenue", value: "৳" + (totalRevenue / 100000).toFixed(1) + "L", icon: TrendingUp, color: "text-emerald-600 bg-emerald-50", sub: "from customers" },
          { label: "Avg Order Value", value: "৳" + (avgOrder / 1000).toFixed(0) + "K", icon: Star, color: "text-amber-600 bg-amber-50", sub: "per order" },
          { label: "VIP Customers", value: vip.length, icon: Star, color: "text-violet-600 bg-violet-50", sub: "spent ৳2L+" },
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

      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by name, email, phone or area..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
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
                    {["Customer", "Contact", "Area", "Orders", "Total Spent", "Status", "Actions"].map(h => (
                      <th key={h} className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(c => {
                    const isVip = c.totalSpent >= 200000;
                    return (
                      <tr key={c.id} className="hover:bg-muted/20 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                              {c.name.charAt(0)}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <p className="font-semibold text-sm">{c.name}</p>
                                {isVip && <Badge className="bg-amber-100 text-amber-700 border-amber-200 border text-[10px] px-1.5">VIP</Badge>}
                              </div>
                              <p className="text-xs text-muted-foreground">Since {new Date(c.joinDate).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <div className="space-y-0.5">
                            <p className="text-xs flex items-center gap-1 text-muted-foreground"><Phone className="w-3 h-3" /> {c.phone}</p>
                            <p className="text-xs flex items-center gap-1 text-muted-foreground"><Mail className="w-3 h-3" /> {c.email}</p>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <p className="text-xs flex items-center gap-1 text-muted-foreground"><MapPin className="w-3 h-3" /> {c.area}</p>
                        </td>
                        <td className="px-5 py-3 font-bold text-center">{c.orders}</td>
                        <td className="px-5 py-3 font-black text-sm">৳{c.totalSpent.toLocaleString("en-BD")}</td>
                        <td className="px-5 py-3">
                          <Badge className={cn("border text-[11px]", isVip ? "bg-amber-100 text-amber-700 border-amber-200" : "bg-emerald-100 text-emerald-700 border-emerald-200")}>
                            {isVip ? "VIP" : "Regular"}
                          </Badge>
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm" className="text-xs h-8 rounded-lg text-muted-foreground hover:text-foreground">View</Button>
                            <Button variant="ghost" size="sm" className="text-xs h-8 rounded-lg text-muted-foreground hover:text-foreground">Message</Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground text-sm">No customers match your search.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
