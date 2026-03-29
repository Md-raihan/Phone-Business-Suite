import { Link, useLocation, Outlet } from "react-router-dom";
import {
  LayoutDashboard, Package, Warehouse, Smartphone, ClipboardList,
  ShoppingBag, ShoppingCart, Users, UserCog, BarChart3, Settings,
  Bell, Search, ChevronRight, LogOut, Menu, X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navGroups = [
  {
    label: "Overview",
    items: [
      { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: "Inventory",
    items: [
      { to: "/admin/products", label: "Products", icon: Package },
      { to: "/admin/inventory", label: "Inventory", icon: Warehouse },
      { to: "/admin/used-phones", label: "Used Phone Intake", icon: Smartphone },
      { to: "/admin/inspection-reports", label: "Inspection Reports", icon: ClipboardList },
    ],
  },
  {
    label: "Sales",
    items: [
      { to: "/admin/purchases", label: "Purchases", icon: ShoppingBag },
      { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
    ],
  },
  {
    label: "Customers",
    items: [
      { to: "/admin/customers", label: "Customers", icon: Users },
    ],
  },
  {
    label: "System",
    items: [
      { to: "/admin/accounts", label: "Accounts", icon: UserCog },
      { to: "/admin/reports", label: "Reports", icon: BarChart3 },
      { to: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function AdminLayout({ children }: { children?: React.ReactNode }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-sidebar-foreground text-sm leading-tight">PhoneHub</div>
            <div className="text-sidebar-foreground/50 text-[10px] leading-tight">Admin Console</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2.5 space-y-5">
        {navGroups.map(group => (
          <div key={group.label}>
            <div className="text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground/40 px-2.5 mb-1.5">
              {group.label}
            </div>
            <ul className="space-y-0.5">
              {group.items.map(item => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                      isActive(item.to, item.exact)
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                        : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
                    )}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 p-2">
          <div className="w-8 h-8 rounded-full bg-sidebar-primary/20 border border-sidebar-border flex items-center justify-center text-sidebar-foreground font-bold text-sm">
            A
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-sidebar-foreground truncate">Admin User</div>
            <div className="text-xs text-sidebar-foreground/50 truncate">admin@phonehub.com</div>
          </div>
          <Link to="/login">
            <button className="text-sidebar-foreground/50 hover:text-sidebar-foreground p-1 rounded transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col bg-sidebar">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-60 bg-sidebar flex flex-col h-full shadow-2xl">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b border-border bg-card flex items-center px-4 gap-4 shrink-0">
          <button
            className="lg:hidden text-muted-foreground hover:text-foreground p-1"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Breadcrumb */}
          <div className="hidden md:flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>Admin</span>
            {location.pathname !== "/admin" && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-foreground font-medium capitalize">
                  {location.pathname.split("/").slice(-1)[0].replace(/-/g, " ")}
                </span>
              </>
            )}
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 ml-auto bg-muted/60 rounded-lg px-3 py-1.5 w-60">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input placeholder="Search..." className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 ml-auto md:ml-0">
            <button className="relative p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent transition-colors">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <Link to="/" className="hidden sm:block">
              <Button variant="outline" size="sm" className="text-xs">View Store</Button>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
