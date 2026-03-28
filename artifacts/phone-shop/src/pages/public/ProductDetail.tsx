import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProduct, useProducts } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart-store";
import { useToast } from "@/hooks/use-toast";
import {
  ShoppingCart, ShieldCheck, Truck, RotateCcw, ChevronRight,
  Star, Phone, MessageCircle, Heart, Minus, Plus, Share2, CheckCircle
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tabs, TabsContent, TabsList, TabsTrigger
} from "@/components/ui/tabs";

const GRADE_INFO: Record<string, { label: string; color: string; desc: string }> = {
  A: { label: "Grade A", color: "bg-emerald-100 text-emerald-700 border-emerald-200", desc: "Excellent condition — 90%+ battery health, minimal to no signs of use." },
  B: { label: "Grade B", color: "bg-blue-100 text-blue-700 border-blue-200", desc: "Good condition — some light scratches on body, screen flawless, new battery." },
  C: { label: "Grade C", color: "bg-amber-100 text-amber-700 border-amber-200", desc: "Fair condition — visible wear, fully functional with 6-month warranty." },
};

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading } = useProduct(id || "");
  const { data: allProducts = [] } = useProducts();
  const addItem = useCartStore(state => state.addItem);
  const { toast } = useToast();

  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="flex flex-col md:flex-row gap-10">
          <Skeleton className="w-full md:w-1/2 aspect-square rounded-3xl" />
          <div className="w-full md:w-1/2 space-y-5">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-12 w-1/3" />
            <div className="space-y-2 pt-6">
              {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-4 w-full" />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-32">
        <p className="text-2xl font-bold mb-4">Product not found</p>
        <Link to="/products"><Button>Back to Products</Button></Link>
      </div>
    );
  }

  const isUsed = product.condition !== "New";
  const gradeInfo = product.grade ? GRADE_INFO[product.grade] : null;
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  const similarProducts = allProducts
    .filter(p => p.brand === product.brand && p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast({ title: "Added to Cart", description: `${product.name} × ${quantity} added.` });
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 py-3 flex items-center flex-wrap gap-1 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={isUsed ? "/used-phones" : "/products"} className="hover:text-primary transition-colors">
            {isUsed ? "Used Phones" : "New Phones"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-primary transition-colors">{product.brand}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground font-medium truncate max-w-[160px]">{product.name}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* ── Image Panel ── */}
          <div className="md:sticky md:top-24">
            <div className="relative bg-slate-50 rounded-3xl p-10 aspect-square flex items-center justify-center group overflow-hidden border border-slate-100">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
              />
              {gradeInfo && (
                <Badge className={`absolute top-5 left-5 border font-semibold text-xs ${gradeInfo.color}`}>
                  {gradeInfo.label}
                </Badge>
              )}
              {savings > 0 && (
                <div className="absolute top-5 right-5 bg-red-500 text-white rounded-full w-14 h-14 flex flex-col items-center justify-center text-center shadow-lg">
                  <span className="text-[9px] font-bold leading-tight">SAVE</span>
                  <span className="text-xs font-black leading-tight">{Math.round((savings / product.originalPrice!) * 100)}%</span>
                </div>
              )}
              <button
                onClick={() => setWishlisted(v => !v)}
                className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center border border-slate-200 hover:border-red-400 transition-colors"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
              </button>
            </div>
            {/* Thumbnail row */}
            <div className="flex gap-3 mt-4">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-20 h-20 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
                  <img src={product.imageUrl} alt="" className="w-full h-full object-contain mix-blend-multiply opacity-80" />
                </div>
              ))}
            </div>
          </div>

          {/* ── Info Panel ── */}
          <div>
            <div className="flex items-start gap-2 mb-3">
              <Badge variant={isUsed ? "secondary" : "default"} className="text-xs uppercase tracking-wider font-bold">
                {product.condition}
              </Badge>
              {product.tag && (
                <Badge className={`text-xs font-bold ${product.tag === "Hot Deal" ? "bg-red-500 text-white" : product.tag === "New Arrival" ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"}`}>
                  {product.tag}
                </Badge>
              )}
            </div>

            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{product.brand}</p>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-slate-200"}`} />
                ))}
              </div>
              <span className="text-sm font-bold text-foreground">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
              {product.stock < 10 && (
                <Badge variant="destructive" className="ml-2 text-xs">Only {product.stock} left!</Badge>
              )}
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-black text-foreground">৳{product.price.toLocaleString()}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xl text-muted-foreground line-through mb-1">৳{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            {savings > 0 && (
              <p className="text-sm text-emerald-600 font-semibold mb-4">
                You save ৳{savings.toLocaleString()} ({Math.round((savings / product.originalPrice!) * 100)}% off)
              </p>
            )}

            {/* Grade info */}
            {gradeInfo && (
              <div className={`rounded-xl border p-4 mb-5 text-sm ${gradeInfo.color}`}>
                <p className="font-bold mb-0.5">Condition: {gradeInfo.label}</p>
                <p>{gradeInfo.desc}</p>
              </div>
            )}

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">{product.description}</p>

            <div className="border-t border-slate-100 pt-5 space-y-5">
              {/* Color */}
              {product.colors.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">
                    Color — <span className="text-foreground normal-case font-semibold">{product.colors[selectedColor]}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(i)}
                        className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                          selectedColor === i
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-slate-200 text-muted-foreground hover:border-slate-400"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Storage + RAM */}
              {(product.storage || product.ram) && (
                <div className="flex gap-6">
                  {product.ram && (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">RAM</p>
                      <button className="px-4 py-2 rounded-lg border-2 border-primary bg-primary/5 text-primary text-sm font-bold">
                        {product.ram}
                      </button>
                    </div>
                  )}
                  {product.storage && (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">Storage</p>
                      <button className="px-4 py-2 rounded-lg border-2 border-primary bg-primary/5 text-primary text-sm font-bold">
                        {product.storage}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Quantity */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">Quantity</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-muted-foreground">{product.stock} in stock</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 mt-6">
              <Button onClick={handleAddToCart} size="lg" className="w-full h-13 text-base rounded-xl font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all">
                <ShoppingCart className="mr-2 w-5 h-5" /> Add to Cart
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`https://wa.me/8801700000000?text=Hi, I'm interested in ${product.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="w-full h-12 rounded-xl font-semibold border-emerald-300 text-emerald-700 hover:bg-emerald-50 gap-2">
                    <MessageCircle className="w-4 h-4" /> WhatsApp Order
                  </Button>
                </a>
                <a href="tel:01700000000">
                  <Button variant="outline" className="w-full h-12 rounded-xl font-semibold gap-2">
                    <Phone className="w-4 h-4" /> Call to Buy
                  </Button>
                </a>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-100">
              {[
                { icon: ShieldCheck, title: "6–12 Month Warranty", sub: "All devices covered" },
                { icon: Truck, title: "Home Delivery", sub: "Across Bangladesh" },
                { icon: RotateCcw, title: "7-Day Exchange", sub: "No questions asked" },
              ].map(b => (
                <div key={b.title} className="text-center">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-2">
                    <b.icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <p className="text-xs font-bold leading-tight">{b.title}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{b.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs: Specs / Condition / Reviews ── */}
        <div className="mt-12 pt-10 border-t border-slate-100">
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="mb-8 h-11 bg-slate-100 rounded-xl">
              <TabsTrigger value="specs" className="rounded-lg flex-1">Specifications</TabsTrigger>
              {isUsed && <TabsTrigger value="condition" className="rounded-lg flex-1">Condition</TabsTrigger>}
              <TabsTrigger value="reviews" className="rounded-lg flex-1">Reviews</TabsTrigger>
            </TabsList>

            {/* Specs */}
            <TabsContent value="specs">
              <div className="max-w-2xl mx-auto">
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  {[
                    ["Brand", product.brand],
                    ["Model", product.name],
                    ["Condition", product.condition],
                    ["Display", product.specs.screen],
                    ["Camera", product.specs.camera],
                    ["Battery", product.specs.battery],
                    product.specs.processor && ["Processor", product.specs.processor],
                    product.specs.os && ["Operating System", product.specs.os],
                    product.ram && ["RAM", product.ram],
                    product.storage && ["Storage", product.storage],
                    product.specs.weight && ["Weight", product.specs.weight],
                    product.specs.network && ["Network", product.specs.network],
                    product.specs.charging && ["Charging", product.specs.charging],
                  ].filter(Boolean).map(([label, value]) => (
                    <div key={label as string} className="flex border-b border-slate-100 last:border-0">
                      <div className="w-40 px-5 py-3.5 font-semibold text-sm text-foreground bg-slate-50 shrink-0">{label}</div>
                      <div className="px-5 py-3.5 text-sm text-muted-foreground">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Condition */}
            {isUsed && (
              <TabsContent value="condition">
                <div className="max-w-2xl mx-auto space-y-4">
                  {gradeInfo && (
                    <div className={`rounded-2xl border p-5 ${gradeInfo.color}`}>
                      <p className="font-bold text-lg mb-1">{gradeInfo.label}</p>
                      <p className="text-sm">{gradeInfo.desc}</p>
                    </div>
                  )}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <h3 className="font-bold">What's Checked Before Sale</h3>
                    {[
                      "Screen display — no dead pixels or yellowing",
                      "Battery health tested and reported",
                      "All buttons and ports functional",
                      "Camera and speakers tested",
                      "No activation lock — iCloud/Google unlocked",
                      "IMEI checked — not blacklisted",
                      "Data wiped and factory reset",
                    ].map(item => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            )}

            {/* Reviews */}
            <TabsContent value="reviews">
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-6 mb-6 p-5 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="text-center">
                    <div className="text-5xl font-black text-foreground">{product.rating}</div>
                    <div className="flex justify-center my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground">{product.reviewCount} reviews</div>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map(star => {
                      const pct = star === 5 ? 68 : star === 4 ? 20 : star === 3 ? 8 : star === 2 ? 2 : 2;
                      return (
                        <div key={star} className="flex items-center gap-2 text-xs">
                          <span className="w-4 text-right text-muted-foreground">{star}</span>
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <div className="flex-1 bg-slate-200 rounded-full h-1.5">
                            <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="w-7 text-muted-foreground">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* Sample reviews */}
                {[
                  { name: "Rakibul H.", stars: 5, date: "March 2026", text: "Excellent product! Received in perfect condition with original box. Fast delivery to Dhaka. Highly recommend PhoneHub!" },
                  { name: "Nusrat J.", stars: 5, date: "February 2026", text: "Got a used iPhone 13 Pro — Grade A. It's basically brand new! Great service and packaging." },
                  { name: "Ariful I.", stars: 4, date: "January 2026", text: "Good product, delivery took 2 days but worth the wait. Would buy again." },
                ].map(review => (
                  <div key={review.name} className="bg-white border border-slate-200 rounded-2xl p-5 mb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
                          {review.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{review.name}</p>
                          <p className="text-xs text-muted-foreground">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < review.stars ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-slate-200"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* ── Similar Products ── */}
        {similarProducts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-100">
            <h2 className="text-2xl font-bold mb-6">Similar {product.brand} Phones</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {similarProducts.map(p => {
                const href = p.category === "used" ? `/used-phone/${p.id}` : `/products/${p.id}`;
                return (
                  <Link to={href} key={p.id} className="group block">
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                      <div className="bg-slate-50 p-4 h-40 flex items-center justify-center">
                        <img src={p.imageUrl} alt={p.name} className="h-full w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="p-3">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{p.brand}</p>
                        <h4 className="font-bold text-xs mt-1 line-clamp-2 group-hover:text-primary">{p.name}</h4>
                        <p className="text-sm font-black mt-2">৳{p.price.toLocaleString()}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
