import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/use-mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Products() {
  const [filterBrand, setFilterBrand] = useState("all");
  const [search, setSearch] = useState("");
  
  const { data: products, isLoading } = useProducts({ condition: "New" });

  const filteredProducts = products?.filter(p => {
    const matchesBrand = filterBrand === "all" || p.brand.toLowerCase() === filterBrand.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesBrand && matchesSearch;
  }) || [];

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">New Devices</h1>
          <p className="text-muted-foreground">Browse our collection of the latest unlocked smartphones.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 shrink-0 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center gap-2 font-bold mb-6 pb-4 border-b border-border">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold mb-3 block">Search</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input 
                    placeholder="Search models..." 
                    className="pl-9 bg-slate-50"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold mb-3 block">Brand</label>
                <Select value={filterBrand} onValueChange={setFilterBrand}>
                  <SelectTrigger className="w-full bg-slate-50">
                    <SelectValue placeholder="All Brands" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Brands</SelectItem>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="samsung">Samsung</SelectItem>
                    <SelectItem value="google">Google</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-semibold mb-3 block">Sort By</label>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-full bg-slate-50">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest Arrivals</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground font-medium">
              Showing {filteredProducts.length} results
            </p>
            <Button variant="outline" size="sm" className="lg:hidden flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-[400px] rounded-2xl bg-slate-100 animate-pulse border border-border/50" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-border">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search term.</p>
              <Button variant="link" onClick={() => { setFilterBrand('all'); setSearch(''); }} className="mt-4">
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link to={`/products/${product.id}`} key={product.id}>
                  <Card className="h-full overflow-hidden group hover:shadow-xl transition-all duration-300 border-border/50 bg-white">
                    <div className="relative aspect-square overflow-hidden bg-slate-50 p-8 flex items-center justify-center border-b border-border/50">
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                      />
                      {product.stock < 10 && (
                        <Badge variant="destructive" className="absolute top-4 left-4 border-none shadow-sm">
                          Only {product.stock} left
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <div className="text-xs text-muted-foreground mb-2 font-bold tracking-wide uppercase">{product.brand}</div>
                      <h3 className="font-bold text-lg mb-2 text-foreground leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-6 line-clamp-1">{product.storage} • {product.specs.screen}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="font-display font-bold text-2xl text-foreground">${product.price}</span>
                        <Button size="sm" className="rounded-full px-6 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                          View
                        </Button>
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
