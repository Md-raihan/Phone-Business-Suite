import { useState } from "react";
import { useProducts } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, Edit2, Trash2, Filter, Package, AlertTriangle, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

const BRANDS = ["Apple", "Samsung", "Xiaomi", "Realme", "OPPO", "Vivo", "OnePlus", "Baseus"];
const CATEGORY_COLORS: Record<string, string> = {
  new: "bg-emerald-100 text-emerald-700 border-emerald-200",
  used: "bg-blue-100 text-blue-700 border-blue-200",
  imported: "bg-violet-100 text-violet-700 border-violet-200",
  accessory: "bg-amber-100 text-amber-700 border-amber-200",
};
const CATEGORY_LABELS: Record<string, string> = { new: "New", used: "Used", imported: "Imported", accessory: "Accessory" };

export function AdminProducts() {
  const { data: products, isLoading } = useProducts();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("all");
  const [category, setCategory] = useState("all");

  const filtered = (products ?? []).filter(p =>
    (brand === "all" || p.brand.toLowerCase() === brand.toLowerCase()) &&
    (category === "all" || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
  );

  const totalValue = filtered.reduce((s, p) => s + p.price * p.stock, 0);
  const lowStockCount = filtered.filter(p => p.stock < 8 && p.stock > 0).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-muted-foreground text-sm">Manage your full product catalog — {products?.length ?? 0} SKUs</p>
        </div>
        <Button className="gap-2 rounded-xl shadow-sm w-fit"><Plus className="w-4 h-4" /> Add Product</Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total SKUs", value: products?.length ?? 0, icon: Package, color: "text-blue-600 bg-blue-50" },
          { label: "Showing", value: filtered.length, icon: Filter, color: "text-violet-600 bg-violet-50" },
          { label: "Low Stock Items", value: lowStockCount, icon: AlertTriangle, color: "text-amber-600 bg-amber-50" },
          { label: "Catalog Value", value: "৳" + (totalValue / 100000).toFixed(1) + "L", icon: Tag, color: "text-emerald-600 bg-emerald-50" },
        ].map(s => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", s.color)}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-xl font-black">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search products..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <Select value={brand} onValueChange={setBrand}>
              <SelectTrigger className="sm:w-40 bg-muted/30"><SelectValue placeholder="Brand" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {BRANDS.map(b => <SelectItem key={b} value={b.toLowerCase()}>{b}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="sm:w-44 bg-muted/30"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="new">New Phones</SelectItem>
                <SelectItem value="used">Used / Refurbished</SelectItem>
                <SelectItem value="imported">Imported</SelectItem>
                <SelectItem value="accessory">Accessories</SelectItem>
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
                    {["Product", "Brand", "Category", "Storage/RAM", "Price (BDT)", "Stock", "Status", "Actions"].map(h => (
                      <th key={h} className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(p => (
                    <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                            <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover mix-blend-multiply" />
                          </div>
                          <div>
                            <p className="font-semibold leading-tight text-sm">{p.name}</p>
                            {p.grade && <p className="text-[10px] text-muted-foreground">Grade {p.grade}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground text-sm font-medium">{p.brand}</td>
                      <td className="px-5 py-3">
                        <Badge className={cn("border text-[11px] font-semibold", CATEGORY_COLORS[p.category])}>{CATEGORY_LABELS[p.category]}</Badge>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground text-sm">{[p.ram, p.storage].filter(Boolean).join(" / ") || "—"}</td>
                      <td className="px-5 py-3 font-bold text-sm">৳{p.price.toLocaleString("en-BD")}</td>
                      <td className="px-5 py-3 font-bold text-sm">
                        <span className={cn(p.stock === 0 ? "text-red-600" : p.stock < 8 ? "text-amber-600" : "text-emerald-600")}>{p.stock}</span>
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
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground"><Edit2 className="w-3.5 h-3.5" /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground text-sm">No products match your filters.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
