import { useParams, Link } from "react-router-dom";
import { useProduct } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart-store";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, ShieldCheck, Truck, RotateCcw, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading } = useProduct(id || "");
  const addItem = useCartStore(state => state.addItem);
  const { toast } = useToast();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-12 flex flex-col md:flex-row gap-12">
        <Skeleton className="w-full md:w-1/2 aspect-square rounded-3xl" />
        <div className="w-full md:w-1/2 space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-12 w-1/3" />
          <div className="space-y-2 pt-8"><Skeleton className="h-4 w-full"/><Skeleton className="h-4 w-full"/></div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="text-center py-32 text-2xl font-bold">Product not found</div>;

  const isUsed = product.condition !== "New";

  const handleAddToCart = () => {
    addItem(product, 1);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="border-b border-border/50 bg-slate-50/50">
        <div className="container mx-auto px-4 md:px-6 py-3 flex items-center text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link to={isUsed ? "/used-phones" : "/products"} className="hover:text-primary transition-colors">
            {isUsed ? "Refurbished" : "Phones"}
          </Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-foreground font-medium">{product.name}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">
          {/* Image Gallery */}
          <div className="w-full md:w-1/2 sticky top-24">
            <div className="bg-slate-50 border border-border/50 rounded-3xl p-12 aspect-square flex items-center justify-center relative overflow-hidden group">
               <img 
                 src={product.imageUrl} 
                 alt={product.name} 
                 className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
               />
               {isUsed && product.grade && (
                 <Badge className="absolute top-6 left-6 text-sm py-1 px-3 bg-white text-foreground border border-border shadow-md backdrop-blur-sm">
                   Grade {product.grade} Condition
                 </Badge>
               )}
            </div>
            {/* Thumbnails placeholder */}
            <div className="flex gap-4 mt-4">
              {[1,2,3].map(i => (
                <div key={i} className="w-20 h-20 rounded-xl bg-slate-50 border border-border/50 p-2 cursor-pointer hover:border-primary transition-colors">
                   <img src={product.imageUrl} className="w-full h-full object-contain mix-blend-multiply opacity-70 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant={isUsed ? "secondary" : "default"} className="uppercase tracking-wider text-[10px] font-bold px-2.5 py-1">
                  {product.condition}
                </Badge>
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{product.brand}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 text-foreground leading-tight">
                {product.name}
              </h1>
              <div className="flex items-end gap-4 mb-6">
                <span className="text-4xl font-display font-bold text-foreground">${product.price}</span>
                {isUsed && (
                  <span className="text-lg text-muted-foreground line-through mb-1">
                    ${(product.price * 1.4).toFixed(0)} New
                  </span>
                )}
              </div>
              
              <div className="prose prose-slate text-muted-foreground">
                <p>
                  Experience the ultimate in mobile technology with the {product.name}. 
                  Featuring a stunning {product.specs.screen} display and an advanced {product.specs.camera} system, 
                  it's designed to capture your world in perfect detail.
                </p>
                {isUsed && (
                  <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-200/50 text-amber-900 text-sm">
                    <strong>Condition Note (Grade {product.grade}):</strong> This device has been fully tested and works perfectly. 
                    {product.grade === 'A' ? ' Shows minimal to no signs of wear.' : ' May show light scratches or scuffs on the body.'}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6 mb-10 pt-6 border-t border-border">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Storage Capacity</h3>
                <div className="flex gap-3">
                  <button className="px-6 py-3 rounded-xl border-2 border-primary bg-primary/5 text-primary font-bold transition-all">
                    {product.storage}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mb-10">
              <Button 
                onClick={handleAddToCart} 
                size="lg" 
                className="w-full h-14 text-lg rounded-xl shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
              >
                <ShoppingCart className="mr-2 w-5 h-5" /> Add to Cart
              </Button>
              <Link to="/checkout" className="w-full">
                <Button variant="secondary" size="lg" className="w-full h-14 text-lg rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-900 border-none">
                  Buy it Now
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border">
              <div className="flex flex-col gap-2">
                <div className="bg-slate-100 w-10 h-10 rounded-full flex items-center justify-center text-slate-700">
                  <Truck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm">Free Delivery</h4>
                <p className="text-xs text-muted-foreground">On orders over $100</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="bg-slate-100 w-10 h-10 rounded-full flex items-center justify-center text-slate-700">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm">1-Year Warranty</h4>
                <p className="text-xs text-muted-foreground">Full coverage included</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="bg-slate-100 w-10 h-10 rounded-full flex items-center justify-center text-slate-700">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm">30-Day Returns</h4>
                <p className="text-xs text-muted-foreground">Hassle-free process</p>
              </div>
            </div>

          </div>
        </div>

        {/* Specs Table */}
        <div className="mt-24 pt-16 border-t border-border max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-8 text-center">Technical Specifications</h2>
          <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-sm text-left">
              <tbody className="divide-y divide-border">
                <tr className="hover:bg-slate-50 transition-colors">
                  <th className="px-6 py-4 font-bold text-foreground bg-slate-50/50 w-1/3">Brand</th>
                  <td className="px-6 py-4 text-muted-foreground">{product.brand}</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <th className="px-6 py-4 font-bold text-foreground bg-slate-50/50">Model Name</th>
                  <td className="px-6 py-4 text-muted-foreground">{product.name}</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <th className="px-6 py-4 font-bold text-foreground bg-slate-50/50">Storage Capacity</th>
                  <td className="px-6 py-4 text-muted-foreground">{product.storage}</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <th className="px-6 py-4 font-bold text-foreground bg-slate-50/50">Display</th>
                  <td className="px-6 py-4 text-muted-foreground">{product.specs.screen}</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <th className="px-6 py-4 font-bold text-foreground bg-slate-50/50">Camera System</th>
                  <td className="px-6 py-4 text-muted-foreground">{product.specs.camera}</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <th className="px-6 py-4 font-bold text-foreground bg-slate-50/50">Battery</th>
                  <td className="px-6 py-4 text-muted-foreground">{product.specs.battery}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
