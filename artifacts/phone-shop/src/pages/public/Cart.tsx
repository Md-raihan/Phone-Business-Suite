import { Link } from "react-router-dom";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Cart() {
  const { items, removeItem, updateQuantity, getTotol } = useCartStore();
  const subtotal = getTotol();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="bg-slate-100 p-6 rounded-full text-slate-400 mb-6">
          <ShoppingBag className="w-16 h-16" />
        </div>
        <h2 className="text-3xl font-display font-bold mb-4">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-md">
          Looks like you haven't added anything to your cart yet. Discover our latest devices or check out some great deals on refurbished phones.
        </p>
        <Link to="/products">
          <Button size="lg" className="rounded-full px-8 h-12 text-base shadow-lg shadow-primary/20">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <h1 className="text-4xl font-display font-bold mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-6">
          {items.map((item) => (
            <div key={item.product.id} className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-2xl border border-border shadow-sm">
              <div className="w-24 h-24 bg-slate-50 rounded-xl p-2 shrink-0 border border-border/50">
                <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-lg mb-1">{item.product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {item.product.storage} | {item.product.condition} {item.product.grade && `(Grade ${item.product.grade})`}
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-4">
                  <div className="flex items-center border border-border rounded-lg bg-slate-50">
                    <button 
                      onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.product.id)}
                    className="text-sm text-destructive font-medium hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>
              <div className="text-2xl font-display font-bold shrink-0">
                ${(item.product.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-[400px] shrink-0">
          <div className="bg-slate-50 rounded-3xl p-8 border border-border sticky top-24">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Estimated Tax (8%)</span>
                <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
            </div>
            <Separator className="mb-6 bg-border/80" />
            <div className="flex justify-between items-end mb-8">
              <span className="font-bold">Total</span>
              <span className="text-3xl font-display font-bold text-primary">${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout">
              <Button size="lg" className="w-full h-14 rounded-xl text-lg font-bold shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5 group">
                Proceed to Checkout <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4" /> Secure SSL encrypted payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
