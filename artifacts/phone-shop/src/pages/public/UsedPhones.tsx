import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/use-mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Filter, CheckCircle2, ShieldCheck, Battery } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function UsedPhones() {
  const { data: products, isLoading } = useProducts();
  const usedProducts = products?.filter(p => p.condition !== "New") || [];

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 mb-12 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <Badge className="bg-white/20 text-white hover:bg-white/30 border-none mb-4">Certified Refurbished</Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Like New. Less Spend.</h1>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            Every device undergoes a rigorous 60-point inspection and comes with a 12-month warranty. Good for your wallet, great for the planet.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/10"><CheckCircle2 className="w-4 h-4 text-green-400" /> 60-Point Inspected</div>
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/10"><ShieldCheck className="w-4 h-4 text-blue-400" /> 1-Year Warranty</div>
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/10"><Battery className="w-4 h-4 text-amber-400" /> 85%+ Battery Health</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Same sidebar structure as Products.tsx but simplified */}
        <div className="w-full lg:w-64 shrink-0 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm sticky top-24">
            <h3 className="font-bold mb-4 flex items-center gap-2"><Filter className="w-4 h-4" /> Refine Search</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold mb-2 block">Grade</label>
                <div className="space-y-2">
                  {['Grade A (Pristine)', 'Grade B (Excellent)', 'Grade C (Good)'].map(grade => (
                    <label key={grade} className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-foreground">
                      <input type="checkbox" className="rounded border-border text-primary focus:ring-primary/20 w-4 h-4" />
                      {grade}
                    </label>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-border">
                <Button variant="outline" className="w-full">Apply Filters</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1">
          {isLoading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {[1, 2, 3].map(i => <div key={i} className="h-[400px] rounded-2xl bg-slate-100 animate-pulse border border-border/50" />)}
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {usedProducts.map((product) => (
                <Link to={`/used-phone/${product.id}`} key={product.id}>
                  <Card className="h-full overflow-hidden group hover:shadow-xl transition-all duration-300 border-border/50 bg-white">
                    <div className="relative aspect-square overflow-hidden bg-slate-50 p-8 flex items-center justify-center border-b border-border/50">
                      <img src={product.imageUrl} alt={product.name} className="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                      <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                        <Badge className="bg-slate-900 text-white hover:bg-slate-800 border-none shadow-sm">
                          {product.condition}
                        </Badge>
                        <Badge variant="secondary" className="border border-border/50 shadow-sm font-bold bg-white/90 backdrop-blur">
                          Grade {product.grade}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="text-xs text-muted-foreground mb-2 font-bold tracking-wide uppercase">{product.brand}</div>
                      <h3 className="font-bold text-lg mb-2 text-foreground leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-6">
                         <span className="text-sm bg-slate-100 px-2 py-1 rounded text-slate-600 font-medium">{product.storage}</span>
                         <span className="text-sm text-green-600 font-medium flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Tested</span>
                      </div>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground line-through decoration-slate-300">New: ${(product.price * 1.4).toFixed(0)}</span>
                          <span className="font-display font-bold text-2xl text-foreground">${product.price}</span>
                        </div>
                        <Button size="sm" className="rounded-full px-5">Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
