import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/use-mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  CheckCircle2, ShieldCheck, Battery, Filter, Search,
  Star, ArrowRight, Tag, RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";

const GRADE_INFO = [
  { grade: "S", label: "Like New", color: "bg-emerald-100 text-emerald-700 border-emerald-300" },
  { grade: "A", label: "Excellent", color: "bg-blue-100 text-blue-700 border-blue-300" },
  { grade: "B", label: "Good", color: "bg-violet-100 text-violet-700 border-violet-300" },
  { grade: "C", label: "Fair", color: "bg-amber-100 text-amber-700 border-amber-300" },
];

const SCORE_MAP: Record<string, string> = { A: "99", B: "90", C: "80" };

export function UsedPhones() {
  const { data: products, isLoading } = useProducts({ category: "used" });
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState("featured");

  const filtered = (products || [])
    .filter(p => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
      const matchGrade = gradeFilter === "all" || p.grade === gradeFilter;
      return matchSearch && matchGrade;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 py-14">
          <div className="max-w-3xl">
            <Badge className="bg-white/15 text-white border-white/25 mb-4">60-Point Certified Refurbished</Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Used & Refurbished Phones<br/>
              <span className="text-blue-300">Grade Certified. Warranty Included.</span>
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed mb-8 max-w-xl">
              Every device undergoes a full 60-point inspection by our certified technicians. Battery health tested,
              all functions verified. Buy with confidence — 6-month warranty included.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: CheckCircle2, text: "60-Point Inspected", color: "text-emerald-400" },
                { icon: ShieldCheck, text: "6-Month Warranty", color: "text-blue-400" },
                { icon: Battery, text: "85%+ Battery Health", color: "text-amber-400" },
                { icon: RefreshCw, text: "7-Day Returns", color: "text-violet-400" },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/15 text-sm">
                  <item.icon className={cn("w-4 h-4", item.color)} />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grade Legend Strip */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-2">Grade Guide:</span>
              {GRADE_INFO.map(g => (
                <div key={g.grade} className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1 border border-white/10">
                  <span className="font-black text-xs text-white">Grade {g.grade}</span>
                  <span className="text-slate-300 text-xs">— {g.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by brand or model..."
              className="pl-9 h-11 bg-white"
            />
          </div>
          <div className="flex gap-3">
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="h-11 w-44 bg-white">
                <Filter className="w-3.5 h-3.5 mr-2 text-muted-foreground" />
                <SelectValue placeholder="All Grades" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Grades</SelectItem>
                {GRADE_INFO.map(g => <SelectItem key={g.grade} value={g.grade}>Grade {g.grade} — {g.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-11 w-44 bg-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Loading..." : <><span className="font-bold text-foreground">{filtered.length}</span> devices found</>}
          </p>
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-96 rounded-2xl bg-slate-200 animate-pulse" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-muted-foreground">No devices match your filters.</p>
            <Button variant="outline" className="mt-4" onClick={() => { setSearch(""); setGradeFilter("all"); }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(product => {
              const savings = product.originalPrice ? product.originalPrice - product.price : 0;
              const savingsPct = product.originalPrice ? Math.round((savings / product.originalPrice) * 100) : 0;
              const gradeInfo = GRADE_INFO.find(g => g.grade === product.grade);
              const score = product.grade ? SCORE_MAP[product.grade] || "90" : "90";

              return (
                <Link to={`/used-phone/${product.id}`} key={product.id} className="group">
                  <Card className="h-full border-slate-200 bg-white overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    {/* Image */}
                    <div className="relative aspect-[4/3] bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                      />
                      {/* Grade Score Badge */}
                      <div className="absolute top-3 left-3 bg-slate-900 text-white rounded-xl px-3 py-2 text-center shadow-lg">
                        <p className="text-xl font-black leading-none">{score}</p>
                        <p className="text-[9px] font-bold text-slate-400 mt-0.5">Grade {product.grade}</p>
                      </div>
                      {/* Savings badge */}
                      {savingsPct > 0 && (
                        <div className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-bold rounded-full px-2.5 py-1 shadow">
                          -{savingsPct}%
                        </div>
                      )}
                      {/* Condition label */}
                      <div className="absolute bottom-3 left-3">
                        <Badge variant="outline" className={cn("text-[10px] font-bold border", gradeInfo?.color)}>
                          {gradeInfo?.label || product.condition}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="p-5 space-y-4">
                      {/* Brand + Name */}
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{product.brand}</p>
                        <h3 className="font-bold text-base leading-tight group-hover:text-primary transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                      </div>

                      {/* Specs chips */}
                      <div className="flex flex-wrap gap-1.5">
                        {[product.ram && `${product.ram} RAM`, product.storage, product.specs.battery && "Bat: " + product.specs.battery].filter(Boolean).map(spec => (
                          <span key={spec} className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                            {spec}
                          </span>
                        ))}
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1.5">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={cn("w-3 h-3", i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200")} />
                          ))}
                        </div>
                        <span className="text-xs font-semibold">{product.rating}</span>
                        <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                      </div>

                      {/* Trust icons */}
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 60-pt Check</span>
                        <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-blue-500" /> 6-mo Warranty</span>
                      </div>

                      {/* Price + CTA */}
                      <div className="flex items-end justify-between pt-3 border-t border-slate-100">
                        <div>
                          {product.originalPrice && (
                            <p className="text-xs text-muted-foreground line-through">৳{product.originalPrice.toLocaleString("en-BD")}</p>
                          )}
                          <p className="text-xl font-black text-foreground">৳{product.price.toLocaleString("en-BD")}</p>
                          {savings > 0 && (
                            <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                              <Tag className="w-2.5 h-2.5" /> Save ৳{savings.toLocaleString("en-BD")}
                            </p>
                          )}
                        </div>
                        <Button size="sm" className="rounded-xl gap-1.5 group-hover:gap-2.5 transition-all font-semibold">
                          View <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}

        {/* Bottom trust strip */}
        {!isLoading && filtered.length > 0 && (
          <div className="mt-10 bg-white rounded-2xl border border-slate-200 p-6 grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: ShieldCheck, title: "Certified by Experts", desc: "Every device tested by our in-house tech team", color: "text-blue-600 bg-blue-50" },
              { icon: RefreshCw, title: "7-Day Return Policy", desc: "Return or exchange within 7 days — no questions", color: "text-emerald-600 bg-emerald-50" },
              { icon: Battery, title: "Battery Guaranteed", desc: "All used phones have 85%+ battery health", color: "text-amber-600 bg-amber-50" },
            ].map(item => (
              <div key={item.title} className="flex flex-col items-center gap-2">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", item.color)}>
                  <item.icon className="w-6 h-6" />
                </div>
                <p className="font-bold text-sm">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
