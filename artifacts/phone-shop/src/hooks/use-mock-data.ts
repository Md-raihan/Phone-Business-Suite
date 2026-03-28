import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

// Types
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  storage: string;
  condition: "New" | "Used" | "Refurbished";
  grade?: "A" | "B" | "C";
  stock: number;
  imageUrl: string;
  specs: {
    screen: string;
    camera: string;
    battery: string;
  };
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
}

// Mock Data
const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 1199,
    storage: "256GB",
    condition: "New",
    stock: 45,
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    specs: { screen: "6.7\" OLED", camera: "48MP Main", battery: "4422 mAh" }
  },
  {
    id: "p2",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1299,
    storage: "512GB",
    condition: "New",
    stock: 32,
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800",
    specs: { screen: "6.8\" AMOLED", camera: "200MP Main", battery: "5000 mAh" }
  },
  {
    id: "p3",
    name: "Google Pixel 8 Pro",
    brand: "Google",
    price: 999,
    storage: "128GB",
    condition: "New",
    stock: 18,
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800",
    specs: { screen: "6.7\" OLED", camera: "50MP Main", battery: "5050 mAh" }
  },
  {
    id: "u1",
    name: "iPhone 13 Pro",
    brand: "Apple",
    price: 549,
    storage: "128GB",
    condition: "Used",
    grade: "A",
    stock: 5,
    imageUrl: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800",
    specs: { screen: "6.1\" OLED", camera: "12MP Main", battery: "3095 mAh" }
  },
  {
    id: "u2",
    name: "Samsung Galaxy S22",
    brand: "Samsung",
    price: 399,
    storage: "128GB",
    condition: "Used",
    grade: "B",
    stock: 8,
    imageUrl: "https://images.unsplash.com/photo-1644982647708-0b2cc3d910b7?auto=format&fit=crop&q=80&w=800",
    specs: { screen: "6.1\" AMOLED", camera: "50MP Main", battery: "3700 mAh" }
  },
  {
    id: "u3",
    name: "iPhone 12",
    brand: "Apple",
    price: 299,
    storage: "64GB",
    condition: "Refurbished",
    grade: "B",
    stock: 12,
    imageUrl: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800",
    specs: { screen: "6.1\" OLED", camera: "12MP Main", battery: "2815 mAh" }
  },
];

const MOCK_ORDERS: Order[] = [
  { id: "ORD-9932", customerName: "Sarah Jenkins", date: "2024-03-15T10:30:00Z", total: 1199, status: "Shipped", items: 1 },
  { id: "ORD-9933", customerName: "Michael Chang", date: "2024-03-15T14:45:00Z", total: 2498, status: "Processing", items: 2 },
  { id: "ORD-9934", customerName: "Emily Davis", date: "2024-03-14T09:15:00Z", total: 549, status: "Delivered", items: 1 },
  { id: "ORD-9935", customerName: "Robert Wilson", date: "2024-03-14T16:20:00Z", total: 89, status: "Pending", items: 3 },
  { id: "ORD-9936", customerName: "Amanda Taylor", date: "2024-03-13T11:05:00Z", total: 1299, status: "Delivered", items: 1 },
];

const MOCK_CUSTOMERS: Customer[] = [
  { id: "C-1", name: "Sarah Jenkins", email: "sarah.j@example.com", phone: "(555) 123-4567", orders: 3, totalSpent: 2450, joinDate: "2023-01-15" },
  { id: "C-2", name: "Michael Chang", email: "m.chang@example.com", phone: "(555) 987-6543", orders: 1, totalSpent: 1299, joinDate: "2023-11-02" },
  { id: "C-3", name: "Emily Davis", email: "emilyd@example.com", phone: "(555) 456-7890", orders: 5, totalSpent: 4120, joinDate: "2022-05-20" },
];

// Helper to simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// --- HOOKS ---

export function useProducts(filters?: { condition?: string, brand?: string }) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: async () => {
      await delay(600);
      let data = [...MOCK_PRODUCTS];
      if (filters?.condition) {
        data = data.filter(p => p.condition === filters.condition);
      }
      if (filters?.brand) {
        data = data.filter(p => p.brand === filters.brand);
      }
      return data;
    }
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      await delay(400);
      return MOCK_PRODUCTS.find(p => p.id === id) || null;
    }
  });
}

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      await delay(800);
      return MOCK_ORDERS;
    }
  });
}

export function useCustomers() {
  return useQuery({
    queryKey: ["customers"],
    queryFn: async () => {
      await delay(700);
      return MOCK_CUSTOMERS;
    }
  });
}

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      await delay(500);
      return {
        revenue: 124500,
        revenueGrowth: "+12.5%",
        orders: 342,
        ordersGrowth: "+5.2%",
        inventory: 1284,
        inventoryStatus: "Healthy",
        activeCustomers: 1890,
        customersGrowth: "+18.1%",
        salesData: [
          { name: "Jan", total: 4000 },
          { name: "Feb", total: 3000 },
          { name: "Mar", total: 2000 },
          { name: "Apr", total: 2780 },
          { name: "May", total: 1890 },
          { name: "Jun", total: 2390 },
          { name: "Jul", total: 3490 },
        ]
      };
    }
  });
}

// Mutations
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async ({ id, status }: { id: string, status: string }) => {
      await delay(500);
      return { id, status };
    },
    onSuccess: (data) => {
      toast({ title: "Order Updated", description: `Order ${data.id} is now ${data.status}` });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  });
}

export function useSubmitTradeIn() {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (data: any) => {
      await delay(1000);
      return data;
    },
    onSuccess: () => {
      toast({ 
        title: "Trade-in Request Submitted", 
        description: "We'll send you an estimated quote via email within 24 hours.",
      });
    }
  });
}

export function useSubmitCheckout() {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (data: any) => {
      await delay(1500);
      return { orderId: "ORD-" + Math.floor(1000 + Math.random() * 9000) };
    },
    onSuccess: (data) => {
      toast({ 
        title: "Order Placed Successfully!", 
        description: `Your order #${data.orderId} has been confirmed.`,
      });
    }
  });
}
