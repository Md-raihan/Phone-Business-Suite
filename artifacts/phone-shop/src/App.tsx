import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { PublicLayout } from "@/layouts/PublicLayout";
import { AdminLayout } from "@/layouts/AdminLayout";

import { Home } from "@/pages/public/Home";
import { Products } from "@/pages/public/Products";
import { ProductDetail } from "@/pages/public/ProductDetail";
import { UsedPhones } from "@/pages/public/UsedPhones";
import { UsedPhoneDetail } from "@/pages/public/UsedPhoneDetail";
import { Cart } from "@/pages/public/Cart";
import { Checkout } from "@/pages/public/Checkout";
import { TradeIn } from "@/pages/public/TradeIn";
import { Wholesale } from "@/pages/public/Wholesale";
import { OrderTracking } from "@/pages/public/OrderTracking";
import { Auth } from "@/pages/public/Auth";
import { Contact } from "@/pages/public/Contact";

import { Dashboard } from "@/pages/admin/Dashboard";
import { AdminProducts } from "@/pages/admin/Products";
import { AdminInventory } from "@/pages/admin/Inventory";
import { AdminUsedPhones } from "@/pages/admin/UsedPhones";
import { AdminInspectionReports } from "@/pages/admin/InspectionReports";
import { AdminPurchases } from "@/pages/admin/Purchases";
import { AdminOrders } from "@/pages/admin/Orders";
import { AdminCustomers } from "@/pages/admin/Customers";
import { AdminAccounts } from "@/pages/admin/Accounts";
import { AdminReports } from "@/pages/admin/Reports";
import { AdminSettings } from "@/pages/admin/Settings";

import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 1000 * 60 * 5 },
  },
});

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter basename={base || "/"}>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout><Home /></PublicLayout>} path="/" />
            <Route element={<PublicLayout><Products /></PublicLayout>} path="/products" />
            <Route element={<PublicLayout><ProductDetail /></PublicLayout>} path="/products/:id" />
            <Route element={<PublicLayout><UsedPhones /></PublicLayout>} path="/used-phones" />
            <Route element={<PublicLayout><UsedPhoneDetail /></PublicLayout>} path="/used-phone/:id" />
            <Route element={<PublicLayout><TradeIn /></PublicLayout>} path="/trade-in" />
            <Route element={<PublicLayout><Wholesale /></PublicLayout>} path="/wholesale" />
            <Route element={<PublicLayout><Cart /></PublicLayout>} path="/cart" />
            <Route element={<PublicLayout><Checkout /></PublicLayout>} path="/checkout" />
            <Route element={<PublicLayout><OrderTracking /></PublicLayout>} path="/order-tracking" />
            <Route element={<Auth />} path="/login" />
            <Route element={<PublicLayout><Contact /></PublicLayout>} path="/contact" />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
            <Route path="/admin/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
            <Route path="/admin/inventory" element={<AdminLayout><AdminInventory /></AdminLayout>} />
            <Route path="/admin/used-phones" element={<AdminLayout><AdminUsedPhones /></AdminLayout>} />
            <Route path="/admin/inspection-reports" element={<AdminLayout><AdminInspectionReports /></AdminLayout>} />
            <Route path="/admin/purchases" element={<AdminLayout><AdminPurchases /></AdminLayout>} />
            <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
            <Route path="/admin/customers" element={<AdminLayout><AdminCustomers /></AdminLayout>} />
            <Route path="/admin/accounts" element={<AdminLayout><AdminAccounts /></AdminLayout>} />
            <Route path="/admin/reports" element={<AdminLayout><AdminReports /></AdminLayout>} />
            <Route path="/admin/settings" element={<AdminLayout><AdminSettings /></AdminLayout>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
