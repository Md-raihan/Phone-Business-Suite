import { useProducts } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Edit2, Trash2 } from "lucide-react";
import { useState } from "react";

export function AdminUsedPhones() {
  const { data: products, isLoading } = useProducts();
  const [search, setSearch] = useState("");

  const usedProducts = products?.filter(p =>
    p.condition !== "New" &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ) || [];

  const gradeColors: Record<string, string> = {
    A: "bg-emerald-100 text-emerald-800",
    B: "bg-blue-100 text-blue-800",
    C: "bg-amber-100 text-amber-800",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Used & Refurbished Phones</h1>
          <p className="text-muted-foreground text-sm">Manage your pre-owned device catalog</p>
        </div>
        <Button className="gap-2 rounded-lg shadow-sm">
          <Plus className="w-4 h-4" /> Add Device
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Grade A Devices", value: usedProducts.filter(p => p.grade === "A").length, color: "text-emerald-600" },
          { label: "Grade B Devices", value: usedProducts.filter(p => p.grade === "B").length, color: "text-blue-600" },
          { label: "Grade C Devices", value: usedProducts.filter(p => p.grade === "C").length, color: "text-amber-600" },
        ].map(stat => (
          <Card key={stat.label} className="shadow-sm border-border/60">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search used devices..."
              className="pl-9 bg-muted/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-y border-border bg-muted/20">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Device</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Brand</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Condition</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Grade</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Price</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Stock</th>
                    <th className="text-right px-6 py-3 font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {usedProducts.map(product => (
                    <tr key={product.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain p-1 mix-blend-multiply" />
                          </div>
                          <span className="font-medium text-foreground">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{product.brand}</td>
                      <td className="px-6 py-4">
                        <Badge variant="secondary" className="text-xs">{product.condition}</Badge>
                      </td>
                      <td className="px-6 py-4">
                        {product.grade && (
                          <Badge className={`${gradeColors[product.grade] || ''} border-none text-xs font-bold`}>
                            Grade {product.grade}
                          </Badge>
                        )}
                      </td>
                      <td className="px-6 py-4 font-semibold">${product.price}</td>
                      <td className="px-6 py-4 text-muted-foreground">{product.stock}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-primary">
                            <Edit2 className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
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
