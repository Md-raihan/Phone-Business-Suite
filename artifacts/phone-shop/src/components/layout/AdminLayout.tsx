import { Link, Outlet, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  BarChart3, 
  Smartphone,
  RefreshCcw,
  ClipboardList,
  LogOut,
  Bell,
  Search
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider, 
  SidebarTrigger,
  SidebarFooter
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AdminLayout() {
  const location = useLocation();

  const menuItems = [
    {
      label: "Overview",
      items: [
        { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
        { title: "Reports", url: "/admin/reports", icon: BarChart3 },
      ]
    },
    {
      label: "Inventory",
      items: [
        { title: "All Products", url: "/admin/products", icon: Package },
        { title: "Used Phones", url: "/admin/used-phones", icon: Smartphone },
        { title: "Inspection Reports", url: "/admin/inspection-reports", icon: ClipboardList },
        { title: "Stock Levels", url: "/admin/inventory", icon: RefreshCcw },
      ]
    },
    {
      label: "Sales",
      items: [
        { title: "Orders", url: "/admin/orders", icon: ShoppingCart },
        { title: "Purchases", url: "/admin/purchases", icon: Package },
        { title: "Customers", url: "/admin/customers", icon: Users },
      ]
    },
    {
      label: "System",
      items: [
        { title: "Accounts", url: "/admin/accounts", icon: Users },
        { title: "Settings", url: "/admin/settings", icon: Settings },
      ]
    }
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50">
        <Sidebar variant="sidebar" className="border-r-0 shadow-lg z-20">
          <SidebarHeader className="p-4 py-6 border-b border-sidebar-border/50">
            <Link to="/admin" className="flex items-center gap-3">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-sm">
                <Smartphone className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl text-sidebar-foreground tracking-tight">
                PhoneHub Admin
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="p-2 gap-4">
            {menuItems.map((group, idx) => (
              <SidebarGroup key={idx}>
                <SidebarGroupLabel className="text-sidebar-foreground/50 uppercase tracking-wider text-[10px] font-bold mb-1">
                  {group.label}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => {
                      const isActive = location.pathname === item.url || 
                                      (item.url !== '/admin' && location.pathname.startsWith(item.url));
                      return (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton 
                            asChild 
                            isActive={isActive}
                            className={`transition-all duration-200 ${
                              isActive 
                                ? 'bg-primary/10 text-primary font-medium hover:bg-primary/15' 
                                : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
                            }`}
                          >
                            <Link to={item.url} className="flex items-center gap-3 py-2">
                              <item.icon className={`w-4 h-4 ${isActive ? 'text-primary' : ''}`} />
                              <span>{item.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-sidebar-border/50">
             <SidebarMenu>
               <SidebarMenuItem>
                 <SidebarMenuButton asChild className="text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10 transition-colors">
                   <Link to="/" className="flex items-center gap-3">
                     <LogOut className="w-4 h-4" />
                     <span>Exit to Storefront</span>
                   </Link>
                 </SidebarMenuButton>
               </SidebarMenuItem>
             </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 lg:px-8 shrink-0 shadow-sm z-10 sticky top-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <div className="hidden md:flex relative w-64 lg:w-96">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  placeholder="Search orders, products, customers..." 
                  className="pl-9 bg-slate-50 border-transparent focus-visible:bg-white transition-all h-9 rounded-full"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 md:gap-5">
              <Button variant="ghost" size="icon" className="relative rounded-full text-muted-foreground hover:text-foreground">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-white"></span>
              </Button>
              <div className="h-6 w-px bg-border mx-1"></div>
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-foreground leading-none group-hover:text-primary transition-colors">Admin User</p>
                  <p className="text-xs text-muted-foreground mt-1">Superadmin</p>
                </div>
                <Avatar className="h-9 w-9 border border-border shadow-sm group-hover:border-primary/50 transition-colors">
                  <AvatarImage src="https://ui.shadcn.com/avatars/01.png" />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">AD</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 lg:p-8">
            <div className="max-w-7xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
