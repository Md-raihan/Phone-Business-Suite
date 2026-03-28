import { Link, useLocation } from "react-router-dom";
import { useCartStore } from "@/store/cart-store";
import { ShoppingCart, Smartphone, Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "New Phones" },
  { to: "/used-phones", label: "Used & Imported" },
  { to: "/trade-in", label: "Trade-In" },
  { to: "/wholesale", label: "Wholesale" },
  { to: "/contact", label: "Contact" },
];

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartCount = useCartStore(state => state.getItemCount());
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> 01700-000000</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> support@phonehub.com.bd</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" /> Bashundhara City, Panthapath, Dhaka
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/60 shadow-sm">
        <div className="container mx-auto px-4 flex items-center h-16 gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl text-foreground tracking-tight">PhoneHub</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  location.pathname === link.to
                    ? "text-primary bg-primary/8"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {/* Cart */}
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative gap-2">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
                <span className="hidden sm:inline text-sm">Cart</span>
              </Button>
            </Link>
            {/* Login */}
            <Link to="/login" className="hidden sm:block">
              <Button size="sm" variant="outline" className="rounded-full px-5">Sign In</Button>
            </Link>
            {/* Hamburger */}
            <button
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-white shadow-lg absolute w-full">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    location.pathname === link.to
                      ? "text-primary bg-primary/8"
                      : "text-foreground hover:bg-accent"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="mt-2">
                <Button className="w-full rounded-xl">Sign In</Button>
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 mt-auto">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                  <Smartphone className="w-4 h-4" />
                </div>
                <span className="font-bold text-lg text-white">PhoneHub</span>
              </div>
              <p className="text-sm leading-relaxed mb-4">Your trusted source for new, refurbished, and trade-in smartphones. Quality guaranteed.</p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Shop</h4>
              <ul className="space-y-2.5 text-sm">
                {[["New Phones", "/products"], ["Refurbished", "/used-phones"], ["Trade-In", "/trade-in"], ["Wholesale", "/wholesale"]].map(([label, to]) => (
                  <li key={to}><Link to={to} className="hover:text-white transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2.5 text-sm">
                {[["Contact Us", "/contact"], ["Order Tracking", "/order-tracking"], ["My Account", "/login"], ["Returns Policy", "#"]].map(([label, to]) => (
                  <li key={label}><Link to={to} className="hover:text-white transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" /> Bashundhara City, Level 3, Panthapath, Dhaka 1205</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0 text-primary" /> 01700-000000</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0 text-primary" /> support@phonehub.com.bd</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>&copy; {new Date().getFullYear()} PhoneHub. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
