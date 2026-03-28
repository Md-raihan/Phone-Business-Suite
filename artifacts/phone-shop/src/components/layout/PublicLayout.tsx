import { Link, Outlet, useLocation } from "react-router-dom";
import { ShoppingCart, Smartphone, Menu, X, User } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { Badge } from "@/components/ui/badge";

export function PublicLayout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const cartItemCount = useCartStore(state => state.getItemCount());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Phones", path: "/products" },
    { name: "Used & Refurbished", path: "/used-phones" },
    { name: "Trade-In", path: "/trade-in" },
    { name: "Wholesale", path: "/wholesale" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-primary-foreground p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-primary/25">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              PhoneHub
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mr-2">
              Support
            </Link>
            <Link to="/login">
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="w-5 h-5 text-foreground" />
              </Button>
            </Link>
            <Link to="/cart">
              <Button variant="outline" size="icon" className="rounded-full relative border-border bg-white shadow-sm hover:border-primary/50 transition-all">
                <ShoppingCart className="w-4 h-4 text-foreground" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 min-w-5 flex items-center justify-center p-0 text-[10px] animate-in zoom-in">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-4">
             <Link to="/cart" className="relative">
                <ShoppingCart className="w-6 h-6 text-foreground" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-4 min-w-4 flex items-center justify-center p-0 text-[10px]">
                    {cartItemCount}
                  </Badge>
                )}
             </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-foreground">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-border shadow-xl p-4 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className="text-lg font-semibold p-2 hover:bg-muted rounded-lg transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="h-px bg-border my-2"></div>
            <Link to="/login">
              <Button className="w-full justify-start gap-2" variant="outline">
                <User className="w-4 h-4" /> Login / Register
              </Button>
            </Link>
            <Link to="/contact">
              <Button className="w-full justify-start gap-2" variant="ghost">
                Contact Support
              </Button>
            </Link>
          </div>
        )}
      </header>

      <main className="flex-grow pt-24 pb-12">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-border py-12 mt-auto">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                  <Smartphone className="w-4 h-4" />
                </div>
                <span className="font-display font-bold text-lg">PhoneHub</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Your premium destination for the latest smartphones, certified refurbished devices, and hassle-free trade-ins.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-foreground">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/products" className="hover:text-primary transition-colors">All Phones</Link></li>
                <li><Link to="/used-phones" className="hover:text-primary transition-colors">Refurbished</Link></li>
                <li><Link to="/trade-in" className="hover:text-primary transition-colors">Trade In</Link></li>
                <li><Link to="/wholesale" className="hover:text-primary transition-colors">Wholesale</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-foreground">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                <li><Link to="/order-tracking" className="hover:text-primary transition-colors">Track Order</Link></li>
                <li><Link to="#" className="hover:text-primary transition-colors">Return Policy</Link></li>
                <li><Link to="#" className="hover:text-primary transition-colors">Warranty</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link to="#" className="hover:text-primary transition-colors">Careers</Link></li>
                <li><Link to="/admin" className="hover:text-primary transition-colors flex items-center gap-1">Staff Login <Badge variant="secondary" className="text-[10px] ml-1">Admin</Badge></Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} PhoneHub Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <Link to="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
