import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProducts } from "@/hooks/use-mock-data";
import {
  ArrowRight, Star, Shield, RefreshCw, Truck, Phone, Package,
  ChevronRight, Zap, Gift, HeartHandshake, Headphones
} from "lucide-react";

// ─── Brand logos (text-based with colored rings) ──────────────────────────────

const BRANDS = [
  { name: "Samsung", logo: "S", color: "bg-blue-600" },
  { name: "Apple", logo: "🍎", color: "bg-slate-800" },
  { name: "Xiaomi", logo: "Mi", color: "bg-orange-500" },
  { name: "Realme", logo: "R", color: "bg-yellow-500" },
  { name: "OPPO", logo: "O", color: "bg-emerald-600" },
  { name: "Vivo", logo: "V", color: "bg-indigo-600" },
  { name: "OnePlus", logo: "1+", color: "bg-red-600" },
  { name: "Infinix", logo: "X", color: "bg-cyan-600" },
];

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product, href }: { product: any; href: string }) {
  const tagColors: Record<string, string> = {
    "New Arrival": "bg-emerald-500 text-white",
    "Hot Deal": "bg-red-500 text-white",
    "Best Seller": "bg-amber-500 text-white",
    "Limited": "bg-violet-600 text-white",
    "Imported": "bg-blue-600 text-white",
  };

  return (
    <Link to={href} className="group block">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="relative bg-slate-50 p-5 flex items-center justify-center h-52">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-40 w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
          />
          {product.tag && (
            <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${tagColors[product.tag] || "bg-slate-700 text-white"}`}>
              {product.tag}
            </span>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-green-100 text-green-700 uppercase">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">{product.brand}</p>
          <h3 className="font-bold text-sm leading-tight mb-2 text-foreground line-clamp-2 group-hover:text-primary transition-colors">{product.name}</h3>
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-slate-200"}`} />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground">({product.reviewCount})</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="text-lg font-bold text-foreground">৳{product.price.toLocaleString()}</div>
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="text-xs text-muted-foreground line-through">৳{product.originalPrice.toLocaleString()}</div>
              )}
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({ title, sub, href, label = "View All" }: { title: string; sub?: string; href: string; label?: string }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        {sub && <p className="text-muted-foreground text-sm mt-0.5">{sub}</p>}
      </div>
      <Link to={href} className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
        {label} <ChevronRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export function Home() {
  const { data: allProducts = [] } = useProducts();

  const newPhones    = allProducts.filter(p => p.category === "new").slice(0, 8);
  const usedPhones   = allProducts.filter(p => p.category === "used").slice(0, 4);
  const imported     = allProducts.filter(p => p.category === "imported").slice(0, 3);
  const accessories  = allProducts.filter(p => p.category === "accessory").slice(0, 4);
  const hotDeals     = allProducts.filter(p => p.tag === "Hot Deal").slice(0, 4);

  return (
    <div className="w-full bg-slate-50">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/30 z-10" />
          <img
            src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=1800"
            alt="Hero"
            className="w-full h-full object-cover object-right opacity-60"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 py-20 lg:py-32">
          <div className="max-w-2xl">
            <Badge className="bg-primary/20 text-blue-300 border-primary/40 mb-5 text-xs px-3 py-1.5 font-semibold">
              🇧🇩 Bangladesh's Trusted Phone Shop
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5 text-white">
              Best Smartphones<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                at Best Prices
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
              New, used &amp; imported phones — Apple, Samsung, Xiaomi, Realme, OPPO and more.
              Fast delivery across Bangladesh with warranty.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/products">
                <Button size="lg" className="h-12 px-8 rounded-full shadow-lg shadow-primary/30 font-semibold">
                  Shop New Phones
                </Button>
              </Link>
              <Link to="/used-phones">
                <Button variant="outline" size="lg" className="h-12 px-8 rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white font-semibold">
                  Used &amp; Refurbished
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Stats bar */}
        <div className="relative z-20 bg-white/10 backdrop-blur-sm border-t border-white/10">
          <div className="container mx-auto px-4 md:px-6 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[
                { value: "10,000+", label: "Happy Customers" },
                { value: "500+", label: "Phone Models" },
                { value: "6 Months", label: "Warranty" },
                { value: "24/7", label: "WhatsApp Support" },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust Bar ────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm text-muted-foreground font-medium">
            {[
              { icon: Shield, text: "1 Year Warranty" },
              { icon: Truck, text: "Home Delivery BD" },
              { icon: RefreshCw, text: "7-Day Exchange" },
              { icon: Phone, text: "01700-000000" },
              { icon: Gift, text: "Free Accessories" },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-1.5">
                <item.icon className="w-4 h-4 text-primary" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Promotional Banners ───────────────────────────────────────────── */}
      <section className="py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link to="/products" className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white hover:shadow-lg transition-shadow group">
              <div className="mb-3">
                <Badge className="bg-white/20 text-white border-none text-xs mb-2">New Arrivals</Badge>
                <h3 className="text-xl font-bold leading-tight">Samsung Galaxy S24 Series</h3>
                <p className="text-blue-200 text-sm mt-1">Starting ৳52,000</p>
              </div>
              <div className="flex items-center text-sm font-semibold group-hover:underline">
                Shop Now <ChevronRight className="w-4 h-4" />
              </div>
              <div className="absolute right-0 bottom-0 opacity-20 text-9xl font-black">S</div>
            </Link>
            <Link to="/used-phones" className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 p-6 text-white hover:shadow-lg transition-shadow group">
              <Badge className="bg-white/20 text-white border-none text-xs mb-2">Best Deal</Badge>
              <h3 className="text-xl font-bold leading-tight">Certified Used iPhones</h3>
              <p className="text-slate-300 text-sm mt-1">Upto 50% OFF original price</p>
              <div className="flex items-center text-sm font-semibold mt-3 group-hover:underline">
                Browse <ChevronRight className="w-4 h-4" />
              </div>
              <div className="absolute right-4 bottom-2 opacity-15 text-8xl">🍎</div>
            </Link>
            <Link to="/trade-in" className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white hover:shadow-lg transition-shadow group">
              <Badge className="bg-white/20 text-white border-none text-xs mb-2">Earn Cash</Badge>
              <h3 className="text-xl font-bold leading-tight">Trade-In Your Old Phone</h3>
              <p className="text-emerald-100 text-sm mt-1">Get instant quote &amp; cash</p>
              <div className="flex items-center text-sm font-semibold mt-3 group-hover:underline">
                Get Quote <ChevronRight className="w-4 h-4" />
              </div>
              <div className="absolute right-2 bottom-0 opacity-20 text-8xl">💸</div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Shop by Brand ─────────────────────────────────────────────────── */}
      <section className="py-8 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-center text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Shop by Brand</h2>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {BRANDS.map(brand => (
              <Link
                to={`/products?brand=${brand.name.toLowerCase()}`}
                key={brand.name}
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${brand.color} flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform`}>
                  {brand.logo}
                </div>
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hot Deals ─────────────────────────────────────────────────────── */}
      <section className="py-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-red-500">Limited Time</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">🔥 Hot Deals</h2>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hotDeals.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                href={p.category === "used" ? `/used-phone/${p.id}` : `/products/${p.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest New Phones ──────────────────────────────────────────────── */}
      <section className="py-10 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader title="Latest New Phones" sub="Brand-new, sealed box with official warranty" href="/products" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {newPhones.map(p => (
              <ProductCard key={p.id} product={p} href={`/products/${p.id}`} />
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link to="/products">
              <Button variant="outline" className="w-full">View All New Phones</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Imported Phones ────────────────────────────────────────────────── */}
      <section className="py-10">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Imported Phones"
            sub="Internationally sourced, unlocked — USA, Korea, Dubai editions"
            href="/products?category=imported"
            label="All Imported"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {imported.map(p => (
              <Link to={`/products/${p.id}`} key={p.id} className="group block">
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex gap-4 p-4 items-center">
                  <div className="bg-slate-50 rounded-xl w-24 h-24 flex items-center justify-center flex-shrink-0">
                    <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Badge className="bg-blue-100 text-blue-700 border-none text-[10px] font-bold mb-1">Imported</Badge>
                    <h3 className="font-bold text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors">{p.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{p.storage} · {p.ram}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-base font-bold">৳{p.price.toLocaleString()}</span>
                      {p.originalPrice && p.originalPrice > p.price && (
                        <span className="text-xs text-muted-foreground line-through">৳{p.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Used & Refurbished ─────────────────────────────────────────────── */}
      <section className="py-10 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Used &amp; Refurbished</h2>
              <p className="text-muted-foreground text-sm mt-0.5">Tested, certified, and backed by 6-month warranty</p>
            </div>
            <Link to="/used-phones" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              Browse All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grade legend */}
          <div className="flex flex-wrap gap-3 mb-5">
            {[
              { grade: "A", desc: "Excellent — near mint, 90%+ battery", color: "bg-emerald-100 text-emerald-700" },
              { grade: "B", desc: "Good — minor marks, new battery", color: "bg-blue-100 text-blue-700" },
              { grade: "C", desc: "Fair — visible wear, fully functional", color: "bg-amber-100 text-amber-700" },
            ].map(g => (
              <span key={g.grade} className={`text-xs px-3 py-1.5 rounded-full font-semibold ${g.color}`}>
                Grade {g.grade}: {g.desc}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {usedPhones.map(p => (
              <ProductCard key={p.id} product={p} href={`/used-phone/${p.id}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Accessories ────────────────────────────────────────────────────── */}
      <section className="py-10">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader title="Accessories" sub="Chargers, earbuds, power banks &amp; more" href="/products?category=accessory" label="All Accessories" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {accessories.map(p => (
              <ProductCard key={p.id} product={p} href={`/products/${p.id}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Trade-In CTA ──────────────────────────────────────────────────── */}
      <section className="py-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500 rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>
            <div className="relative z-10 p-8 md:p-14 lg:flex lg:items-center lg:justify-between gap-10">
              <div className="mb-8 lg:mb-0 max-w-xl">
                <Badge className="bg-white/15 text-white border-none mb-4 text-xs">Trade-In Program</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Turn your old phone into cash!
                </h2>
                <p className="text-slate-300 text-base leading-relaxed mb-6">
                  Get an instant quote for your old device. We buy all brands — Apple, Samsung, Xiaomi and more.
                  Free pickup across Dhaka &amp; major cities.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/trade-in">
                    <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-8 font-bold">
                      Get Instant Quote
                    </Button>
                  </Link>
                  <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="lg" className="rounded-full px-8 border-white/30 text-white hover:bg-white/10 hover:text-white">
                      💬 WhatsApp Us
                    </Button>
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 shrink-0">
                {[
                  { icon: Zap, title: "Instant Quote", sub: "Get price in 5 minutes" },
                  { icon: Package, title: "Free Pickup", sub: "We come to you" },
                  { icon: HeartHandshake, title: "Best Rates", sub: "Market-best buyback" },
                  { icon: Shield, title: "Safe &amp; Secure", sub: "Data wiped guaranteed" },
                ].map(item => (
                  <div key={item.title} className="bg-white/10 rounded-2xl p-4">
                    <item.icon className="w-6 h-6 text-blue-400 mb-2" />
                    <div className="text-white font-bold text-sm">{item.title}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Wholesale Banner ─────────────────────────────────────────────── */}
      <section className="py-8 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white text-center md:text-left">
              <Badge className="bg-white/20 text-white border-none text-xs mb-3">B2B Program</Badge>
              <h3 className="text-2xl font-bold mb-2">Wholesale &amp; Bulk Orders</h3>
              <p className="text-blue-100 text-sm max-w-md">
                Are you a retailer or distributor? Get special pricing, priority stock, and dedicated account management.
              </p>
            </div>
            <Link to="/wholesale" className="shrink-0">
              <Button className="bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-full px-8 h-12">
                Enquire Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────────────── */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center mb-2">Why Choose PhoneHub?</h2>
          <p className="text-muted-foreground text-center text-sm mb-10">Dhaka's most trusted mobile phone shop since 2018</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Genuine Products", desc: "100% authentic devices, no fake or clone phones" },
              { icon: RefreshCw, title: "Easy Exchange", desc: "7-day no-questions-asked exchange policy" },
              { icon: Truck, title: "Fast Delivery", desc: "Dhaka same-day, outside 24–48 hours" },
              { icon: Headphones, title: "After-Sales Care", desc: "Dedicated support team via WhatsApp & call" },
            ].map(f => (
              <div key={f.title} className="text-center p-5 bg-white rounded-2xl border border-slate-200 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-sm mb-2">{f.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
