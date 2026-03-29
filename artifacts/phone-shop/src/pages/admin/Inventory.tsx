import { useState } from "react";
import { useProducts } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, Package, Warehouse, TrendingDown, Search, RefreshCw, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const BRANDS_ORDER = ["Apple", "Samsung", "Xiaomi", "Realme", "OPPO", "Vivo", "OnePlus"];

export function AdminInventory() {
  const { data: products, isLoading } = useProducts();
  const [search, setSearch] = useState("");
  const [expandedBrand, setExpandedBrand] = useState<string | null>(null);

  const allProducts = products ?? [];
  const totalStock = allProducts.reduce((s, p) => s + p.stock, 0);
  const lowStock = allProducts.filter(p => p.stock > 0 && p.stock < 8);
  const outOfStock = allProducts.filter(p => p.stock === 0);
  const totalSkus = allProducts.length;

  const byBrand = BRANDS_ORDER.map(brand => {
    const items = allProducts.filter(p => p.brand === brand);
    const units = items.reduce((s, p) => s + p.stock, 0);
    const low = items.filter(p => p.stock > 0 && p.stock < 8).length;
    const out = items.filter(p => p.stock === 0).length;
    const maxStock = Math.max(...items.map(p => p.stock), 1);
    return { brand, items, units, low, out, maxStock };
  }).filter(b => b.items.length > 0);

  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inventory</h1>
          <p className="text-muted-foreground text-sm">Monitor stock levels and plan replenishment</p>
        </div>
        <Button variant="outline" className="gap-2 rounded-xl"><RefreshCw className="w-4 h-4" /> Refresh</Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total SKUs", value: totalSkus, icon: Package, color: "text-blue-600 bg-blue-50 border-blue-100", sub: "product lines" },
          { label: "Total Units", value: totalStock, icon: Warehouse, color: "text-emerald-600 bg-emerald-50 border-emerald-100", sub: "in stock" },
          { label: "Low Stock", value: lowStock.length, icon: AlertTriangle, color: "text-amber-600 bg-amber-50 border-amber-100", sub: "< 8 units" },
          { label: "Out of Stock", value: outOfStock.length, icon: TrendingDown, color: "text-red-600 bg-red-50 border-red-100", sub: "need restocking" },
        ].map(s => (
          <Card key={s.label} className="border shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm text-muted-foreground font-medium">{s.label}</p>
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center border shrink-0", s.color)}>
                  <s.icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-black">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Low Stock Alert Banner */}
      {lowStock.length > 0 && (
        <Card className="border-amber-300 bg-amber-50/40 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-bold text-amber-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Low Stock Alerts — {lowStock.length} items need attention
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y border-amber-200 bg-amber-100/50">
                    {["Product", "Brand", "Category", "Current Stock", "Action"].map(h => (
                      <th key={h} className="text-left px-5 py-2.5 font-semibold text-amber-800 text-xs">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100">
                  {lowStock.map(p => (
                    <tr key={p.id} className="hover:bg-amber-50 transition-colors">
                      <td className="px-5 py-3 font-semibold text-sm">{p.name}</td>
                      <td className="px-5 py-3 text-muted-foreground text-sm">{p.brand}</td>
                      <td className="px-5 py-3 text-muted-foreground text-sm capitalize">{p.category}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span className={cn("font-black text-sm", p.stock <= 3 ? "text-red-600" : "text-amber-600")}>{p.stock} units</span>
                          <Progress value={(p.stock / 30) * 100} className="w-20 h-2" />
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <Button size="sm" variant="outline" className="text-xs h-7 rounded-lg border-amber-300 text-amber-700 hover:bg-amber-100">
                          Reorder
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stock by Brand (Expandable) */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Stock by Brand</CardTitle>
          <p className="text-xs text-muted-foreground">Click a brand to expand its products</p>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">{[1,2,3].map(i => <div key={i} className="h-12 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="divide-y divide-border">
              {byBrand.map(b => (
                <div key={b.brand}>
                  <button
                    onClick={() => setExpandedBrand(expandedBrand === b.brand ? null : b.brand)}
                    className="w-full flex items-center gap-4 px-5 py-4 hover:bg-muted/20 transition-colors text-left"
                  >
                    <div className="w-32 font-semibold text-sm">{b.brand}</div>
                    <div className="flex-1">
                      <Progress value={Math.min((b.units / totalStock) * 100 * 3, 100)} className="h-2" />
                    </div>
                    <div className="w-20 text-sm font-bold text-right">{b.units} units</div>
                    <div className="flex gap-2">
                      {b.low > 0 && <Badge className="bg-amber-100 text-amber-700 border-amber-200 border text-[10px]">{b.low} low</Badge>}
                      {b.out > 0 && <Badge className="bg-red-100 text-red-700 border-red-200 border text-[10px]">{b.out} out</Badge>}
                    </div>
                    <ChevronDown className={cn("w-4 h-4 text-muted-foreground shrink-0 transition-transform", expandedBrand === b.brand && "rotate-180")} />
                  </button>
                  {expandedBrand === b.brand && (
                    <div className="bg-muted/20 border-t border-border">
                      {b.items.map(p => (
                        <div key={p.id} className="flex items-center gap-4 px-8 py-2.5 border-b border-border/50 last:border-0 text-sm">
                          <div className="flex-1 font-medium">{p.name}</div>
                          <div className="text-muted-foreground w-24">{p.storage}</div>
                          <div className="w-32">
                            <Progress value={(p.stock / b.maxStock) * 100} className="h-1.5" />
                          </div>
                          <div className={cn("w-16 font-bold text-right", p.stock === 0 ? "text-red-600" : p.stock < 8 ? "text-amber-600" : "text-emerald-600")}>
                            {p.stock} units
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Full Inventory Search */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold mb-2">Full Inventory Search</CardTitle>
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by product or brand..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-border bg-muted/20">
                  {["Product", "Brand", "Category", "SKU ID", "Price", "Stock", "Status"].map(h => (
                    <th key={h} className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.slice(0, 20).map(p => (
                  <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-5 py-3 font-medium text-sm">{p.name}</td>
                    <td className="px-5 py-3 text-muted-foreground text-sm">{p.brand}</td>
                    <td className="px-5 py-3 text-muted-foreground text-sm capitalize">{p.category}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground font-mono">{p.id.toUpperCase()}</td>
                    <td className="px-5 py-3 font-bold text-sm">৳{p.price.toLocaleString("en-BD")}</td>
                    <td className="px-5 py-3 font-bold text-sm">
                      <div className="flex items-center gap-2">
                        <span className={cn(p.stock === 0 ? "text-red-600" : p.stock < 8 ? "text-amber-600" : "text-emerald-600")}>{p.stock}</span>
                        <Progress value={Math.min((p.stock / 50) * 100, 100)} className="w-16 h-1.5" />
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      {p.stock === 0 ? (
                        <Badge className="bg-red-100 text-red-700 border-red-200 border text-[11px]">Out of Stock</Badge>
                      ) : p.stock < 8 ? (
                        <Badge className="bg-amber-100 text-amber-700 border-amber-200 border text-[11px]">Low Stock</Badge>
                      ) : (
                        <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 border text-[11px]">In Stock</Badge>
                      )}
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
