import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cart-store";
import { useSubmitCheckout } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Lock, CreditCard } from "lucide-react";

export function Checkout() {
  const navigate = useNavigate();
  const { items, getTotol, clearCart } = useCartStore();
  const submitOrder = useSubmitCheckout();
  
  const subtotal = getTotol();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    exp: "",
    cvv: ""
  });

  if (items.length === 0 && !submitOrder.isSuccess) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">No items to checkout</h2>
        <Link to="/"><Button>Return Home</Button></Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitOrder.mutate(formData, {
      onSuccess: () => {
        clearCart();
        // keep showing success state
      }
    });
  };

  if (submitOrder.isSuccess) {
    return (
      <div className="container mx-auto px-4 py-32 flex flex-col items-center justify-center text-center max-w-lg">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-100">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-4 text-foreground">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Thank you for your purchase. Your order number is 
          <span className="font-bold text-foreground bg-slate-100 px-2 py-1 rounded mx-1">
            {submitOrder.data?.orderId}
          </span>. 
          We'll email you an order confirmation with details and tracking info.
        </p>
        <Link to="/order-tracking">
          <Button size="lg" variant="outline" className="rounded-full px-8">Track Order Status</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 max-w-6xl">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Form Column */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-8 text-muted-foreground font-medium text-sm">
            <Link to="/cart" className="hover:text-foreground transition-colors">Cart</Link>
            <span>/</span>
            <span className="text-foreground">Information & Shipping</span>
            <span>/</span>
            <span>Payment</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Contact */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6 text-foreground">Contact Information</h2>
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    required 
                    placeholder="you@example.com"
                    className="h-12 bg-slate-50/50"
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
            </section>

            <Separator />

            {/* Shipping */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6 text-foreground">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" required className="h-12 bg-slate-50/50" onChange={e => setFormData({...formData, firstName: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" required className="h-12 bg-slate-50/50" onChange={e => setFormData({...formData, lastName: e.target.value})} />
                </div>
                <div className="grid gap-2 col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" required className="h-12 bg-slate-50/50" onChange={e => setFormData({...formData, address: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" required className="h-12 bg-slate-50/50" onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="zip">ZIP code</Label>
                  <Input id="zip" required className="h-12 bg-slate-50/50" onChange={e => setFormData({...formData, zip: e.target.value})} />
                </div>
              </div>
            </section>

            <Separator />

            {/* Payment */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6 text-foreground flex items-center gap-2">
                Payment <Lock className="w-4 h-4 text-muted-foreground" />
              </h2>
              <div className="bg-slate-50 rounded-2xl border border-border p-6 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <CreditCard className="w-24 h-24" />
                </div>
                <div className="relative z-10 grid gap-2 col-span-2">
                  <Label htmlFor="cardNumber">Card number</Label>
                  <Input id="cardNumber" placeholder="0000 0000 0000 0000" required className="h-12 bg-white" onChange={e => setFormData({...formData, cardNumber: e.target.value})} />
                </div>
                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="exp">Expiration date (MM/YY)</Label>
                    <Input id="exp" placeholder="MM/YY" required className="h-12 bg-white" onChange={e => setFormData({...formData, exp: e.target.value})} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="cvv">Security code</Label>
                    <Input id="cvv" placeholder="CVV" required className="h-12 bg-white" onChange={e => setFormData({...formData, cvv: e.target.value})} />
                  </div>
                </div>
              </div>
            </section>

            <Button 
              type="submit" 
              size="lg" 
              disabled={submitOrder.isPending}
              className="w-full h-16 text-lg font-bold rounded-xl shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
            >
              {submitOrder.isPending ? "Processing..." : `Pay $${total.toFixed(2)}`}
            </Button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-[450px] shrink-0">
          <div className="bg-slate-50 rounded-3xl p-8 border border-border sticky top-24">
            <h3 className="font-bold text-lg mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-4 items-center">
                  <div className="relative w-16 h-16 bg-white rounded-lg border border-border/50 p-1 flex-shrink-0">
                    <img src={item.product.imageUrl} className="w-full h-full object-contain mix-blend-multiply" />
                    <span className="absolute -top-2 -right-2 bg-slate-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">{item.product.storage}</p>
                  </div>
                  <div className="text-sm font-bold">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            <Separator className="my-6 bg-border/80" />
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-foreground font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Taxes</span>
                <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <Separator className="my-6 bg-border/80" />
            
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">Total</span>
              <span className="text-3xl font-display font-bold text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
