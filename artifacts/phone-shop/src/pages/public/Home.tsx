import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useProducts } from "@/hooks/use-mock-data";
import { ArrowRight, Star, Shield, RefreshCw, Zap } from "lucide-react";
import { motion } from "framer-motion";

export function Home() {
  const { data: products, isLoading } = useProducts();
  const featured = products?.slice(0, 4) || [];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent z-10" />
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-phones.png`} 
            alt="Latest Smartphones" 
            className="w-full h-full object-cover object-right opacity-80"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="bg-primary/20 text-primary border-primary/30 mb-6 px-3 py-1">
                New Arrivals Available
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-6 text-white">
                Upgrade to the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">Extraordinary</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-300 mb-8 max-w-lg leading-relaxed">
                Discover the latest flagship devices, certified refurbished classics, and unbeatable trade-in values all in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8 rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40">
                    Shop New Phones
                  </Button>
                </Link>
                <Link to="/used-phones">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-base h-12 px-8 rounded-full bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white">
                    View Refurbished
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 bg-white border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "12-Month Warranty", desc: "Every device comes with our comprehensive warranty." },
              { icon: RefreshCw, title: "Hassle-Free Returns", desc: "Not satisfied? Return it within 30 days, no questions asked." },
              { icon: Zap, title: "Express Shipping", desc: "Free next-day delivery on all orders over $500." },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-border/50 hover:shadow-md transition-all">
                <div className="bg-primary/10 p-4 rounded-full text-primary mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Featured Devices</h2>
              <p className="text-muted-foreground">Handpicked selections for you.</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-1 text-primary font-medium hover:underline">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-[400px] rounded-2xl bg-slate-200 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((product) => (
                <Link to={product.condition === 'New' ? `/products/${product.id}` : `/used-phone/${product.id}`} key={product.id}>
                  <Card className="h-full overflow-hidden group hover:shadow-xl transition-all duration-300 border-border/50 bg-white">
                    <div className="relative aspect-square overflow-hidden bg-slate-100 p-6 flex items-center justify-center">
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                      />
                      <Badge className="absolute top-4 left-4 bg-white/90 text-foreground backdrop-blur border border-border/50">
                        {product.condition}
                      </Badge>
                      {product.grade && (
                        <Badge variant="secondary" className="absolute top-4 right-4 border border-border/50">
                          Grade {product.grade}
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <div className="text-xs text-muted-foreground mb-2 font-medium tracking-wide uppercase">{product.brand}</div>
                      <h3 className="font-bold text-lg mb-1 truncate text-foreground group-hover:text-primary transition-colors">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                        <span>{product.storage}</span>
                        <span>•</span>
                        <div className="flex items-center text-amber-500">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="ml-1 text-slate-600 font-medium">4.9</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
                        <span className="font-display font-bold text-xl">${product.price}</span>
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
          <div className="mt-8 text-center sm:hidden">
            <Link to="/products">
              <Button variant="outline" className="w-full">View all devices</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trade-in Promo */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-slate-900 rounded-3xl overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 opacity-40 mix-blend-overlay">
              <img 
                src={`${import.meta.env.BASE_URL}images/trade-in-promo.png`} 
                alt="Trade in your device" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 p-8 md:p-16 lg:p-24 max-w-2xl text-white">
              <Badge className="bg-white/20 text-white border-none mb-6">Trade-In Program</Badge>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                Turn your old phone into new possibilities.
              </h2>
              <p className="text-lg text-slate-300 mb-8">
                Get an instant estimate for your current device and apply the credit directly toward your new purchase. It's fast, easy, and good for the planet.
              </p>
              <Link to="/trade-in">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-8 h-12 text-base font-semibold">
                  Get Your Quote Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
