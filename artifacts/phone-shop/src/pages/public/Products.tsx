import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "@/hooks/use-mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal, X, Star, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";

const BRANDS = ["Apple", "Samsung", "Xiaomi", "Realme", "OPPO", "Vivo", "OnePlus"];
const CATEGORIES = [
  { value: "all", label: "All Phones" },
  { value: "new", label: "New Phones" },
  { value: "used", label: "Used / Refurbished" },
  { value: "imported", label: "Imported Phones" },
  { value: "accessory", label: "Accessories" },
];
const MAX_PRICE = 160000;

const TAG_COLORS: Record<string, string> = {
  "New Arrival": "bg-emerald-500 text-white",
  "Hot Deal": "bg-red-500 text-white",
  "Best Seller": "bg-amber-500 text-white",
  "Imported": "bg-blue-600 text-white",
};

function FilterPanel({
  search, setSearch, selectedBrands, toggleBrand, category, setCategory,
  priceRange, setPriceRange, sortBy, setSortBy, onClear, activeCount,
}: {
  search: string; setSearch: (v: string) => void;
  selectedBrands: string[]; toggleBrand: (b: string) => void;
  category: string; setCategory: (v: string) => void;
  priceRange: [number, number]; setPriceRange: (v: [number, number]) => void;
  sortBy: string; setSortBy: (v: string) => void;
  onClear: () => void; activeCount: number;
}) {
  const [showBrands, setShowBrands] = useState(true);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" /> Filters
          {activeCount > 0 && (
            <Badge className="ml-1 bg-primary text-white text-[10px] px-2 py-0.5">{activeCount}</Badge>
          )}
        </h3>
        {activeCount > 0 && (
          <button onClick={onClear} className="text-xs text-destructive font-semibold flex items-center gap-1 hover:underline">
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>

      {/* Search */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2 block">Search</label>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search phones..."
            className="pl-8 h-9 text-sm bg-slate-50"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2 block">Category</label>
        <div className="space-y-1.5">
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg font-medium transition-colors ${
                category === cat.value
                  ? "bg-primary text-white"
                  : "text-foreground hover:bg-slate-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2 block">Sort By</label>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="h-9 text-sm bg-slate-50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Featured</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="newest">Newest Arrivals</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2 block">
          Price Range
        </label>
        <div className="flex justify-between text-xs text-muted-foreground mb-3">
          <span>৳{priceRange[0].toLocaleString()}</span>
          <span>৳{priceRange[1].toLocaleString()}</span>
        </div>
        <Slider
          min={0}
          max={MAX_PRICE}
          step={1000}
          value={priceRange}
          onValueChange={v => setPriceRange(v as [number, number])}
          className="w-full"
        />
      </div>

      {/* Brands */}
      <div>
        <button
          onClick={() => setShowBrands(v => !v)}
          className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1 w-full"
        >
          Brand {showBrands ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
        {showBrands && (
          <div className="flex flex-wrap gap-2">
            {BRANDS.map(brand => (
              <button
                key={brand}
                onClick={() => toggleBrand(brand)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  selectedBrands.includes(brand)
                    ? "bg-primary text-white border-primary"
                    : "border-slate-200 text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Products() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    initialBrand ? [initialBrand.charAt(0).toUpperCase() + initialBrand.slice(1)] : []
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);
  const [sortBy, setSortBy] = useState("default");

  const { data: allProducts = [], isLoading } = useProducts();

  const filtered = useMemo(() => {
    let data = [...allProducts];
    if (category !== "all") data = data.filter(p => p.category === category);
    if (selectedBrands.length > 0) data = data.filter(p => selectedBrands.includes(p.brand));
    data = data.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (search) data = data.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
    );
    if (sortBy === "price-asc") data.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") data.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") data.sort((a, b) => b.rating - a.rating);
    return data;
  }, [allProducts, category, selectedBrands, priceRange, search, sortBy]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSearch(""); setCategory("all"); setSelectedBrands([]);
    setPriceRange([0, MAX_PRICE]); setSortBy("default");
  };

  const activeCount = [
    search ? 1 : 0,
    category !== "all" ? 1 : 0,
    selectedBrands.length,
    priceRange[0] > 0 || priceRange[1] < MAX_PRICE ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const filterProps = {
    search, setSearch, selectedBrands, toggleBrand, category, setCategory,
    priceRange, setPriceRange, sortBy, setSortBy, onClear: clearFilters, activeCount,
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <h1 className="text-2xl font-bold">All Phones &amp; Accessories</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {CATEGORIES.find(c => c.value === category)?.label || "All Products"}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sticky top-24">
              <FilterPanel {...filterProps} />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 gap-3 bg-white rounded-xl border border-slate-200 p-3">
              <p className="text-sm text-muted-foreground font-medium">
                <span className="font-bold text-foreground">{filtered.length}</span> products found
              </p>
              <div className="flex items-center gap-2">
                {/* Active filter chips */}
                <div className="hidden sm:flex flex-wrap gap-1.5">
                  {selectedBrands.map(b => (
                    <button
                      key={b}
                      onClick={() => toggleBrand(b)}
                      className="flex items-center gap-1 text-xs bg-primary/10 text-primary font-semibold px-2.5 py-1 rounded-full hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      {b} <X className="w-3 h-3" />
                    </button>
                  ))}
                </div>
                {/* Mobile filter sheet */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden gap-2 h-9">
                      <SlidersHorizontal className="w-3.5 h-3.5" /> Filter
                      {activeCount > 0 && (
                        <Badge className="bg-primary text-white text-[10px] px-1.5 py-0">{activeCount}</Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-72 overflow-y-auto">
                    <SheetHeader className="mb-6">
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <FilterPanel {...filterProps} />
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Grid */}
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-72 rounded-2xl bg-slate-200 animate-pulse" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-300">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search term.</p>
                <Button variant="outline" onClick={clearFilters}>Clear all filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map(product => {
                  const isUsed = product.category === "used";
                  const href = isUsed ? `/used-phone/${product.id}` : `/products/${product.id}`;
                  return (
                    <Link to={href} key={product.id} className="group block">
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                        {/* Image */}
                        <div className="relative bg-slate-50 flex items-center justify-center h-44 p-4">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-32 w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                          />
                          {product.tag && (
                            <span className={`absolute top-2.5 left-2.5 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${TAG_COLORS[product.tag] || "bg-slate-700 text-white"}`}>
                              {product.tag}
                            </span>
                          )}
                          {product.originalPrice && product.originalPrice > product.price && (
                            <span className="absolute top-2.5 right-2.5 text-[9px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                            </span>
                          )}
                          {product.grade && (
                            <Badge variant="secondary" className="absolute bottom-2.5 left-2.5 text-[9px]">
                              Grade {product.grade}
                            </Badge>
                          )}
                        </div>
                        {/* Info */}
                        <div className="p-3 flex flex-col flex-1">
                          <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-1">{product.brand}</p>
                          <h3 className="font-bold text-xs leading-snug mb-1.5 text-foreground line-clamp-2 group-hover:text-primary transition-colors flex-1">{product.name}</h3>
                          {(product.storage || product.ram) && (
                            <p className="text-[10px] text-muted-foreground mb-2">
                              {[product.ram, product.storage].filter(Boolean).join(" / ")}
                            </p>
                          )}
                          <div className="flex items-center gap-1 mb-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-2.5 h-2.5 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-slate-200"}`} />
                              ))}
                            </div>
                            <span className="text-[9px] text-muted-foreground">({product.reviewCount})</span>
                          </div>
                          <div className="flex items-end justify-between">
                            <div>
                              <div className="text-sm font-bold text-foreground">৳{product.price.toLocaleString()}</div>
                              {product.originalPrice && product.originalPrice > product.price && (
                                <div className="text-[10px] text-muted-foreground line-through">৳{product.originalPrice.toLocaleString()}</div>
                              )}
                            </div>
                            <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
