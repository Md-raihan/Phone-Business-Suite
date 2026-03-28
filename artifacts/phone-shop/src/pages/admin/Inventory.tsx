import { useProducts } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Package, TrendingUp, Plus, RefreshCw } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function AdminInventory() {
  const { data: products, isLoading } = useProducts();
  const totalStock = products?.reduce((sum, p) => sum + p.stock, 0) ?? 0;
  const lowStock = products?.filter(p => p.stock < 10) ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inventory</h1>
          <p className="text-muted-foreground text-sm">Monitor stock levels and manage replenishment</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2"><RefreshCw className="w-4 h-4" /> Sync</Button>
          <Button size="sm" className="gap-2"><Plus className="w-4 h-4" /> Restock</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="shadow-sm border-border/60">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total In Stock</p>
              <p className="text-2xl font-bold">{totalStock.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/60">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-amber-600">{lowStock.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/60">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Inventory Value</p>
              <p className="text-2xl font-bold">$284K</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-amber-800 text-sm">Low Stock Warning</p>
            <p className="text-amber-700 text-sm">
              {lowStock.map(p => p.name).join(", ")} {lowStock.length === 1 ? "has" : "have"} fewer than 10 units remaining.
            </p>
          </div>
        </div>
      )}

      {/* Stock Levels Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Stock Levels</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">{[1,2,3,4].map(i => <div key={i} className="h-16 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="divide-y divide-border">
              {products?.map(product => {
                const maxStock = 100;
                const stockPct = Math.min((product.stock / maxStock) * 100, 100);
                const isLow = product.stock < 10;
                return (
                  <div key={product.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-3 sm:w-64">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain p-1 mix-blend-multiply" />
                      </div>
                      <div>
                        <div className="font-medium text-sm text-foreground">{product.name}</div>
                        <div className="text-xs text-muted-foreground">{product.storage} · {product.condition}</div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className={`font-semibold ${isLow ? "text-amber-600" : "text-foreground"}`}>
                          {product.stock} units
                        </span>
                        <span className="text-muted-foreground">Max: {maxStock}</span>
                      </div>
                      <Progress
                        value={stockPct}
                        className={`h-2 ${isLow ? "[&>div]:bg-amber-500" : "[&>div]:bg-primary"}`}
                      />
                    </div>
                    <div className="flex items-center gap-2 sm:w-32 justify-end">
                      {isLow && <Badge className="bg-amber-100 text-amber-800 border-none text-xs">Low Stock</Badge>}
                      <Button variant="outline" size="sm" className="text-xs h-7">Reorder</Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
