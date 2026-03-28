import { useState } from "react";
import { useProducts } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Plus, Edit2, Trash2, Filter } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";

export function AdminProducts() {
  const { data: products, isLoading } = useProducts();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("all");

  const filtered = products?.filter(p =>
    (brand === "all" || p.brand.toLowerCase() === brand.toLowerCase()) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-muted-foreground text-sm">Manage your product catalog</p>
        </div>
        <Button className="gap-2 rounded-lg shadow-sm">
          <Plus className="w-4 h-4" /> Add Product
        </Button>
      </div>

      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                className="pl-9 bg-muted/30"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={brand} onValueChange={setBrand}>
              <SelectTrigger className="w-full sm:w-40 bg-muted/30">
                <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="samsung">Samsung</SelectItem>
                <SelectItem value="google">Google</SelectItem>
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
                <thead className="border-y border-border bg-muted/20">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Product</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Brand</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Storage</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Condition</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Price</th>
                    <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Stock</th>
                    <th className="text-right px-6 py-3 font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(product => (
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
                      <td className="px-6 py-4 text-muted-foreground">{product.storage}</td>
                      <td className="px-6 py-4">
                        <Badge variant={product.condition === "New" ? "default" : "secondary"} className="text-xs">
                          {product.condition} {product.grade && `(${product.grade})`}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 font-semibold">${product.price}</td>
                      <td className="px-6 py-4">
                        <span className={`font-medium ${product.stock < 10 ? "text-destructive" : "text-emerald-600"}`}>
                          {product.stock} units
                        </span>
                      </td>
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
              {filtered.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No products found matching your criteria.</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
