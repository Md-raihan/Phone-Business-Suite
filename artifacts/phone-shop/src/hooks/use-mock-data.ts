import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  storage: string;
  ram: string;
  condition: "New" | "Used" | "Refurbished";
  category: "new" | "used" | "imported" | "accessory";
  grade?: "A" | "B" | "C";
  stock: number;
  imageUrl: string;
  tag?: "New Arrival" | "Hot Deal" | "Best Seller" | "Limited" | "Imported";
  rating: number;
  reviewCount: number;
  colors: string[];
  description: string;
  specs: {
    screen: string;
    camera: string;
    battery: string;
    processor?: string;
    os?: string;
    weight?: string;
    network?: string;
    charging?: string;
  };
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  date: string;
  total: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: number;
  paymentMethod: string;
  address: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
  area: string;
}

export interface Purchase {
  id: string;
  date: string;
  supplier: string;
  items: string;
  quantity: number;
  total: number;
  status: "Completed" | "Pending" | "Cancelled";
  invoiceNo: string;
}

export interface IntakeDevice {
  id: string;
  date: string;
  sellerName: string;
  sellerPhone: string;
  brand: string;
  model: string;
  storage: string;
  imei: string;
  condition: string;
  purchasePrice: number;
  salePrice?: number;
  status: "Pending Inspection" | "Inspected" | "Listed" | "Sold";
  grade?: "A" | "B" | "C";
}

export interface InspectionReport {
  id: string;
  intakeId: string;
  deviceName: string;
  brand: string;
  date: string;
  inspector: string;
  passCount: number;
  noteCount: number;
  failCount: number;
  grade: "A" | "B" | "C";
  batteryHealth: number;
  status: "Completed" | "In Progress" | "Pending";
  notes: string;
}

export interface Account {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Staff" | "Viewer";
  status: "Active" | "Inactive";
  lastLogin: string;
  phone: string;
}

// ─── Mock Products (Bangladesh context, prices in BDT) ──────────────────────

const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1", name: "iPhone 15 Pro Max", brand: "Apple", price: 135000, originalPrice: 145000,
    storage: "256GB", ram: "8GB", condition: "New", category: "new", stock: 12, tag: "Hot Deal",
    rating: 4.9, reviewCount: 312,
    colors: ["Natural Titanium", "Blue Titanium", "Black Titanium", "White Titanium"],
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    description: "Apple iPhone 15 Pro Max with A17 Pro chip, 48MP camera system, and titanium build.",
    specs: { screen: "6.7\" Super Retina XDR OLED", camera: "48MP Main + 12MP UW + 12MP 5x Tele", battery: "4422 mAh", processor: "Apple A17 Pro", os: "iOS 17", weight: "221g", network: "5G", charging: "27W MagSafe" }
  },
  {
    id: "p2", name: "Samsung Galaxy S24 Ultra", brand: "Samsung", price: 145000, originalPrice: 155000,
    storage: "512GB", ram: "12GB", condition: "New", category: "new", stock: 8, tag: "Best Seller",
    rating: 4.8, reviewCount: 245, colors: ["Titanium Gray", "Titanium Black", "Titanium Violet"],
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S24 Ultra with built-in S Pen and 200MP camera.",
    specs: { screen: "6.8\" QHD+ Dynamic AMOLED 2X", camera: "200MP Main + 12MP UW + 50MP + 10MP", battery: "5000 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14", weight: "232g", network: "5G", charging: "45W Wired" }
  },
  {
    id: "p3", name: "Samsung Galaxy A55 5G", brand: "Samsung", price: 52000, originalPrice: 55000,
    storage: "256GB", ram: "8GB", condition: "New", category: "new", stock: 30, tag: "New Arrival",
    rating: 4.6, reviewCount: 128, colors: ["Awesome Navy", "Awesome Iceblue", "Awesome Lilac"],
    imageUrl: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy A55 5G with stunning AMOLED display.",
    specs: { screen: "6.6\" FHD+ Super AMOLED 120Hz", camera: "50MP OIS + 12MP + 5MP", battery: "5000 mAh", processor: "Exynos 1480", os: "Android 14", weight: "213g", network: "5G", charging: "25W" }
  },
  {
    id: "p4", name: "Xiaomi 14 Pro", brand: "Xiaomi", price: 72000, originalPrice: 78000,
    storage: "512GB", ram: "16GB", condition: "New", category: "new", stock: 15, tag: "Hot Deal",
    rating: 4.7, reviewCount: 189, colors: ["White", "Black", "Rock Grey"],
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800",
    description: "Xiaomi 14 Pro with Leica camera and 120W HyperCharge.",
    specs: { screen: "6.73\" 2K AMOLED 120Hz", camera: "50MP Leica + 50MP UW + 50MP Tele", battery: "4880 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14 / HyperOS", weight: "223g", network: "5G", charging: "120W Hyper" }
  },
  {
    id: "p5", name: "Realme 12 Pro+ 5G", brand: "Realme", price: 38000, originalPrice: 42000,
    storage: "256GB", ram: "12GB", condition: "New", category: "new", stock: 22, tag: "Best Seller",
    rating: 4.5, reviewCount: 203, colors: ["Navigator Beige", "Submarine Blue"],
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800",
    description: "Realme 12 Pro+ 5G with periscope telephoto camera.",
    specs: { screen: "6.7\" FHD+ Curved AMOLED 120Hz", camera: "50MP OIS + 8MP Periscope + 8MP UW", battery: "5000 mAh", processor: "Snapdragon 7s Gen 2", os: "Android 14", weight: "196g", network: "5G", charging: "67W SuperVOOC" }
  },
  {
    id: "p6", name: "OPPO Reno 11 Pro 5G", brand: "OPPO", price: 55000, originalPrice: 59000,
    storage: "256GB", ram: "12GB", condition: "New", category: "new", stock: 18, tag: "New Arrival",
    rating: 4.6, reviewCount: 97, colors: ["Rock Grey", "Marble White"],
    imageUrl: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800",
    description: "OPPO Reno 11 Pro 5G with AI Portrait features.",
    specs: { screen: "6.74\" FHD+ AMOLED 120Hz Curved", camera: "50MP OIS + 32MP Tele + 8MP UW", battery: "4600 mAh", processor: "Dimensity 8200", os: "Android 14", weight: "181g", network: "5G", charging: "80W SUPERVOOC" }
  },
  {
    id: "p7", name: "OnePlus 12", brand: "OnePlus", price: 88000, originalPrice: 95000,
    storage: "256GB", ram: "16GB", condition: "New", category: "new", stock: 7, tag: "Hot Deal",
    rating: 4.8, reviewCount: 142, colors: ["Flowy Emerald", "Silky Black"],
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&q=80&w=800",
    description: "OnePlus 12 with Hasselblad camera and 100W SUPERVOOC.",
    specs: { screen: "6.82\" QHD+ AMOLED LTPO 120Hz", camera: "50MP Hasselblad + 48MP UW + 64MP Periscope", battery: "5400 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14", weight: "220g", network: "5G", charging: "100W SUPERVOOC" }
  },
  {
    id: "p8", name: "Redmi Note 13 Pro+ 5G", brand: "Xiaomi", price: 32000, originalPrice: 35000,
    storage: "256GB", ram: "8GB", condition: "New", category: "new", stock: 40, tag: "Best Seller",
    rating: 4.6, reviewCount: 387, colors: ["Moonlight White", "Midnight Black", "Fusion Purple"],
    imageUrl: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&q=80&w=800",
    description: "Redmi Note 13 Pro+ 5G with 200MP camera.",
    specs: { screen: "6.67\" FHD+ Curved AMOLED 120Hz", camera: "200MP OIS + 8MP UW + 2MP Macro", battery: "5000 mAh", processor: "Dimensity 7200 Ultra", os: "Android 13", weight: "204g", network: "5G", charging: "120W HyperCharge" }
  },
  {
    id: "p9", name: "Vivo V29 Pro", brand: "Vivo", price: 48000, originalPrice: 52000,
    storage: "256GB", ram: "12GB", condition: "New", category: "new", stock: 20, tag: "New Arrival",
    rating: 4.5, reviewCount: 88, colors: ["Himalayan Blue", "Silk Maroon"],
    imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=800",
    description: "Vivo V29 Pro with 50MP Aura Portrait Camera.",
    specs: { screen: "6.78\" FHD+ AMOLED 120Hz", camera: "50MP OIS + 12MP + 8MP", battery: "4600 mAh", processor: "Snapdragon 778G", os: "Android 13", weight: "186g", network: "4G LTE", charging: "80W FlashCharge" }
  },
  {
    id: "p10", name: "Samsung Galaxy S23 FE", brand: "Samsung", price: 60000, originalPrice: 65000,
    storage: "256GB", ram: "8GB", condition: "New", category: "new", stock: 4, tag: "Hot Deal",
    rating: 4.5, reviewCount: 165, colors: ["Graphite", "Cream", "Mint"],
    imageUrl: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S23 FE — flagship experience.",
    specs: { screen: "6.4\" FHD+ Dynamic AMOLED 120Hz", camera: "50MP OIS + 12MP UW + 8MP Tele", battery: "4500 mAh", processor: "Snapdragon 8 Gen 1", os: "Android 14", weight: "209g", network: "5G", charging: "25W" }
  },
  {
    id: "imp1", name: "iPhone 15 (USA Version)", brand: "Apple", price: 108000, originalPrice: 118000,
    storage: "128GB", ram: "6GB", condition: "New", category: "imported", stock: 6, tag: "Imported",
    rating: 4.8, reviewCount: 210, colors: ["Black", "Blue", "Green", "Yellow", "Pink"],
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    description: "Apple iPhone 15 USA version, dual SIM, unlocked.",
    specs: { screen: "6.1\" Super Retina XDR OLED", camera: "48MP Main + 12MP UW", battery: "3877 mAh", processor: "Apple A16 Bionic", os: "iOS 17", weight: "171g", network: "5G", charging: "20W MagSafe" }
  },
  {
    id: "imp2", name: "iPhone 14 Pro (Korea Version)", brand: "Apple", price: 92000, originalPrice: 100000,
    storage: "256GB", ram: "6GB", condition: "New", category: "imported", stock: 5, tag: "Imported",
    rating: 4.7, reviewCount: 167, colors: ["Deep Purple", "Gold", "Silver", "Space Black"],
    imageUrl: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&q=80&w=800",
    description: "iPhone 14 Pro Korea version, Dynamic Island.",
    specs: { screen: "6.1\" ProMotion OLED 120Hz", camera: "48MP Main + 12MP UW + 12MP 3x Tele", battery: "3200 mAh", processor: "Apple A16 Bionic", os: "iOS 17", weight: "206g", network: "5G", charging: "27W" }
  },
  {
    id: "imp3", name: "Samsung Galaxy S24+ (Global)", brand: "Samsung", price: 110000, originalPrice: 122000,
    storage: "512GB", ram: "12GB", condition: "New", category: "imported", stock: 9, tag: "Imported",
    rating: 4.7, reviewCount: 98, colors: ["Cobalt Violet", "Onyx Black", "Jade Green"],
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S24+ global version.",
    specs: { screen: "6.7\" QHD+ Dynamic AMOLED 2X 120Hz", camera: "50MP OIS + 12MP UW + 10MP 3x Tele", battery: "4900 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14", weight: "196g", network: "5G", charging: "45W" }
  },
  {
    id: "u1", name: "iPhone 13 Pro", brand: "Apple", price: 70000, originalPrice: 110000,
    storage: "256GB", ram: "6GB", condition: "Used", category: "used", grade: "A", stock: 4, tag: "Best Seller",
    rating: 4.7, reviewCount: 89, colors: ["Sierra Blue", "Graphite", "Gold"],
    imageUrl: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800",
    description: "iPhone 13 Pro Grade A — 90%+ battery health.",
    specs: { screen: "6.1\" ProMotion OLED 120Hz", camera: "12MP OIS + 12MP UW + 12MP 3x Tele", battery: "3095 mAh", processor: "Apple A15 Bionic", os: "iOS 17", weight: "204g", network: "5G", charging: "27W" }
  },
  {
    id: "u2", name: "Samsung Galaxy S22 Ultra", brand: "Samsung", price: 58000, originalPrice: 130000,
    storage: "256GB", ram: "12GB", condition: "Used", category: "used", grade: "A", stock: 3, tag: "Hot Deal",
    rating: 4.6, reviewCount: 61, colors: ["Phantom Black", "White", "Burgundy"],
    imageUrl: "https://images.unsplash.com/photo-1644982647708-0b2cc3d910b7?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S22 Ultra Grade A with S Pen.",
    specs: { screen: "6.8\" QHD+ Dynamic AMOLED 2X 120Hz", camera: "108MP + 12MP UW + 10MP + 10MP", battery: "5000 mAh", processor: "Snapdragon 8 Gen 1", os: "Android 14", weight: "228g", network: "5G", charging: "45W" }
  },
  {
    id: "u3", name: "iPhone 12 Pro", brand: "Apple", price: 45000, originalPrice: 95000,
    storage: "128GB", ram: "6GB", condition: "Refurbished", category: "used", grade: "B", stock: 10,
    rating: 4.4, reviewCount: 142, colors: ["Pacific Blue", "Graphite", "Gold"],
    imageUrl: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800",
    description: "iPhone 12 Pro refurbished, Grade B — minor scuffs, new battery.",
    specs: { screen: "6.1\" Super Retina XDR OLED", camera: "12MP OIS + 12MP UW + 12MP 2x Tele", battery: "2815 mAh (new)", processor: "Apple A14 Bionic", os: "iOS 17", weight: "187g", network: "5G", charging: "20W" }
  },
  {
    id: "u4", name: "Samsung Galaxy A53 5G", brand: "Samsung", price: 22000, originalPrice: 42000,
    storage: "128GB", ram: "6GB", condition: "Used", category: "used", grade: "A", stock: 15,
    rating: 4.4, reviewCount: 55, colors: ["Awesome Black", "Awesome Blue"],
    imageUrl: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy A53 5G Grade A — excellent condition.",
    specs: { screen: "6.5\" FHD+ Super AMOLED 120Hz", camera: "64MP OIS + 12MP UW + 5MP + 5MP", battery: "5000 mAh", processor: "Exynos 1280", os: "Android 14", weight: "189g", network: "5G", charging: "25W" }
  },
  {
    id: "u5", name: "OnePlus 10 Pro", brand: "OnePlus", price: 38000, originalPrice: 75000,
    storage: "256GB", ram: "12GB", condition: "Used", category: "used", grade: "B", stock: 6,
    rating: 4.5, reviewCount: 48, colors: ["Volcanic Black", "Emerald Forest"],
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&q=80&w=800",
    description: "OnePlus 10 Pro Grade B — minor wear on back.",
    specs: { screen: "6.7\" QHD+ AMOLED LTPO 120Hz", camera: "48MP Hasselblad + 50MP UW + 8MP Tele", battery: "5000 mAh", processor: "Snapdragon 8 Gen 1", os: "Android 13", weight: "200g", network: "5G", charging: "80W SUPERVOOC" }
  },
  {
    id: "acc1", name: "Apple AirPods Pro (2nd Gen)", brand: "Apple", price: 28000, originalPrice: 32000,
    storage: "", ram: "", condition: "New", category: "accessory", stock: 25, tag: "Best Seller",
    rating: 4.9, reviewCount: 420, colors: ["White"],
    imageUrl: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=800",
    description: "Apple AirPods Pro 2nd Gen with ANC and USB-C case.",
    specs: { battery: "6 hrs ANC / 30 hrs total", charging: "MagSafe / USB-C", screen: "", camera: "" }
  },
  {
    id: "acc2", name: "Samsung 65W Super Fast Charger", brand: "Samsung", price: 3500, originalPrice: 4200,
    storage: "", ram: "", condition: "New", category: "accessory", stock: 80, tag: "Hot Deal",
    rating: 4.7, reviewCount: 213, colors: ["White", "Black"],
    imageUrl: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=800",
    description: "Samsung 65W USB-C Super Fast Charger.",
    specs: { charging: "65W PD", screen: "", camera: "", battery: "" }
  },
  {
    id: "acc3", name: "Baseus 20000mAh Power Bank", brand: "Baseus", price: 4800, originalPrice: 5500,
    storage: "", ram: "", condition: "New", category: "accessory", stock: 45, tag: "Best Seller",
    rating: 4.6, reviewCount: 188, colors: ["Black", "White"],
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800",
    description: "Baseus 20000mAh Power Bank with 65W PD.",
    specs: { battery: "20000 mAh", charging: "65W PD", screen: "", camera: "" }
  },
  {
    id: "acc4", name: "Samsung Galaxy Buds 2 Pro", brand: "Samsung", price: 12000, originalPrice: 15000,
    storage: "", ram: "", condition: "New", category: "accessory", stock: 30, tag: "Hot Deal",
    rating: 4.7, reviewCount: 156, colors: ["Graphite", "White", "Bora Purple"],
    imageUrl: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy Buds 2 Pro with ANC.",
    specs: { battery: "5 hrs ANC / 29 hrs total", charging: "Wireless + USB-C", screen: "", camera: "" }
  },
];

// ─── Mock Orders ─────────────────────────────────────────────────────────────

const MOCK_ORDERS: Order[] = [
  { id: "ORD-9932", customerName: "Rakibul Hasan", phone: "01712-345678", date: "2026-03-29T10:30:00Z", total: 135000, status: "Pending", items: 1, paymentMethod: "bKash", address: "Mirpur-10, Dhaka" },
  { id: "ORD-9931", customerName: "Nusrat Jahan", phone: "01815-678901", date: "2026-03-29T08:15:00Z", total: 90500, status: "Processing", items: 2, paymentMethod: "Nagad", address: "Uttara, Dhaka" },
  { id: "ORD-9930", customerName: "Ariful Islam", phone: "01911-234567", date: "2026-03-28T14:00:00Z", total: 70000, status: "Shipped", items: 1, paymentMethod: "Cash on Delivery", address: "Gulshan-2, Dhaka" },
  { id: "ORD-9929", customerName: "Fatema Akter", phone: "01712-789012", date: "2026-03-28T09:30:00Z", total: 38000, status: "Delivered", items: 1, paymentMethod: "Bank Transfer", address: "Chittagong" },
  { id: "ORD-9928", customerName: "Sabbir Rahman", phone: "01616-345678", date: "2026-03-27T16:45:00Z", total: 52000, status: "Delivered", items: 1, paymentMethod: "bKash", address: "Sylhet" },
  { id: "ORD-9927", customerName: "Tanzina Sultana", phone: "01913-222333", date: "2026-03-27T11:00:00Z", total: 145000, status: "Processing", items: 1, paymentMethod: "Bank Transfer", address: "Dhanmondi, Dhaka" },
  { id: "ORD-9926", customerName: "Imran Hossain", phone: "01811-555666", date: "2026-03-26T13:20:00Z", total: 32000, status: "Shipped", items: 1, paymentMethod: "Nagad", address: "Rajshahi" },
  { id: "ORD-9925", customerName: "Mousumi Begum", phone: "01711-444555", date: "2026-03-26T09:10:00Z", total: 28500, status: "Pending", items: 2, paymentMethod: "bKash", address: "Wari, Dhaka" },
  { id: "ORD-9924", customerName: "Kamrul Islam", phone: "01612-888999", date: "2026-03-25T15:00:00Z", total: 88000, status: "Delivered", items: 1, paymentMethod: "Cash on Delivery", address: "Khulna" },
  { id: "ORD-9923", customerName: "Sharmin Akter", phone: "01915-123456", date: "2026-03-25T10:30:00Z", total: 60000, status: "Cancelled", items: 1, paymentMethod: "bKash", address: "Barisal" },
];

// ─── Mock Customers ───────────────────────────────────────────────────────────

const MOCK_CUSTOMERS: Customer[] = [
  { id: "C-1", name: "Rakibul Hasan", email: "rakib.hasan@gmail.com", phone: "01712-345678", orders: 3, totalSpent: 295500, joinDate: "2024-01-15", area: "Mirpur, Dhaka" },
  { id: "C-2", name: "Nusrat Jahan", email: "nusrat.j@gmail.com", phone: "01815-678901", orders: 1, totalSpent: 90500, joinDate: "2024-11-02", area: "Uttara, Dhaka" },
  { id: "C-3", name: "Ariful Islam", email: "ariful@gmail.com", phone: "01911-234567", orders: 5, totalSpent: 412000, joinDate: "2023-05-20", area: "Gulshan, Dhaka" },
  { id: "C-4", name: "Fatema Akter", email: "fatema.a@gmail.com", phone: "01712-789012", orders: 2, totalSpent: 74500, joinDate: "2024-07-08", area: "Chittagong" },
  { id: "C-5", name: "Sabbir Rahman", email: "sabbir.r@gmail.com", phone: "01616-345678", orders: 4, totalSpent: 189000, joinDate: "2023-09-15", area: "Sylhet" },
  { id: "C-6", name: "Tanzina Sultana", email: "tanzina@gmail.com", phone: "01913-222333", orders: 2, totalSpent: 198000, joinDate: "2024-03-01", area: "Dhanmondi, Dhaka" },
  { id: "C-7", name: "Imran Hossain", email: "imran.h@gmail.com", phone: "01811-555666", orders: 3, totalSpent: 125000, joinDate: "2024-02-14", area: "Rajshahi" },
  { id: "C-8", name: "Kamrul Islam", email: "kamrul@gmail.com", phone: "01612-888999", orders: 6, totalSpent: 520000, joinDate: "2022-11-08", area: "Khulna" },
];

// ─── Mock Purchases ───────────────────────────────────────────────────────────

const MOCK_PURCHASES: Purchase[] = [
  { id: "PUR-001", date: "2026-03-25", supplier: "MobileWorld Distributor", items: "Samsung Galaxy S24 Ultra x5", quantity: 5, total: 600000, status: "Completed", invoiceNo: "MW-2026-0312" },
  { id: "PUR-002", date: "2026-03-22", supplier: "Apple BD Authorized", items: "iPhone 15 Pro Max x3", quantity: 3, total: 360000, status: "Completed", invoiceNo: "AB-2026-0198" },
  { id: "PUR-003", date: "2026-03-20", supplier: "Xiaomi Bangladesh", items: "Xiaomi 14 Pro x10", quantity: 10, total: 680000, status: "Completed", invoiceNo: "XMI-2026-0765" },
  { id: "PUR-004", date: "2026-03-18", supplier: "Realme BD Distributor", items: "Realme 12 Pro+ x15", quantity: 15, total: 525000, status: "Completed", invoiceNo: "RLM-2026-0442" },
  { id: "PUR-005", date: "2026-03-15", supplier: "OPPO BD Official", items: "OPPO Reno 11 Pro x8", quantity: 8, total: 384000, status: "Completed", invoiceNo: "OPP-2026-0331" },
  { id: "PUR-006", date: "2026-03-28", supplier: "OnePlus BD", items: "OnePlus 12 x5", quantity: 5, total: 390000, status: "Pending", invoiceNo: "OPL-2026-0087" },
  { id: "PUR-007", date: "2026-03-27", supplier: "Vivo BD Distributor", items: "Vivo V29 Pro x12", quantity: 12, total: 516000, status: "Pending", invoiceNo: "VVO-2026-0201" },
  { id: "PUR-008", date: "2026-03-10", supplier: "Accessory Hub BD", items: "Mixed Accessories x50", quantity: 50, total: 185000, status: "Completed", invoiceNo: "AHB-2026-1102" },
];

// ─── Mock Intake Devices ──────────────────────────────────────────────────────

const MOCK_INTAKE: IntakeDevice[] = [
  { id: "INT-001", date: "2026-03-20", sellerName: "Rifat Hossain", sellerPhone: "01711-112233", brand: "Samsung", model: "Galaxy S22+", storage: "256GB", imei: "35899900****", condition: "Minor scratches on back", purchasePrice: 42000, salePrice: 58000, status: "Listed", grade: "A" },
  { id: "INT-002", date: "2026-03-21", sellerName: "Mahfuz Ahmed", sellerPhone: "01812-334455", brand: "Apple", model: "iPhone 13", storage: "128GB", imei: "35111222****", condition: "Screen good, back cracked", purchasePrice: 38000, status: "Pending Inspection" },
  { id: "INT-003", date: "2026-03-22", sellerName: "Sadia Islam", sellerPhone: "01913-556677", brand: "Xiaomi", model: "Xiaomi 12 Pro", storage: "256GB", imei: "86099977****", condition: "Good overall, battery 82%", purchasePrice: 25000, salePrice: 35000, status: "Inspected", grade: "B" },
  { id: "INT-004", date: "2026-03-24", sellerName: "Jakir Hossain", sellerPhone: "01614-778899", brand: "Samsung", model: "Galaxy A72", storage: "128GB", imei: "35766644****", condition: "Excellent condition", purchasePrice: 15000, salePrice: 21000, status: "Listed", grade: "A" },
  { id: "INT-005", date: "2026-03-25", sellerName: "Nasrin Begum", sellerPhone: "01715-990011", brand: "Apple", model: "iPhone 12", storage: "64GB", imei: "35234111****", condition: "Light use, battery 88%", purchasePrice: 30000, status: "Pending Inspection" },
  { id: "INT-006", date: "2026-03-26", sellerName: "Tanvir Rahman", sellerPhone: "01811-223344", brand: "OnePlus", model: "OnePlus 9 Pro", storage: "256GB", imei: "86177733****", condition: "Frame dented slightly", purchasePrice: 20000, salePrice: 28000, status: "Inspected", grade: "B" },
  { id: "INT-007", date: "2026-03-27", sellerName: "Shumi Akter", sellerPhone: "01912-445566", brand: "Xiaomi", model: "Redmi Note 11 Pro", storage: "128GB", imei: "86322255****", condition: "Used daily, good condition", purchasePrice: 10000, salePrice: 14500, status: "Sold", grade: "A" },
];

// ─── Mock Inspection Reports ──────────────────────────────────────────────────

const MOCK_INSPECTIONS: InspectionReport[] = [
  { id: "INS-001", intakeId: "INT-001", deviceName: "Samsung Galaxy S22+", brand: "Samsung", date: "2026-03-21", inspector: "Tanim Hossain", passCount: 47, noteCount: 3, failCount: 0, grade: "A", batteryHealth: 91, status: "Completed", notes: "Minor back scratches. All functions pass. Battery excellent." },
  { id: "INS-002", intakeId: "INT-003", deviceName: "Xiaomi 12 Pro", brand: "Xiaomi", date: "2026-03-23", inspector: "Sabbir Molla", passCount: 42, noteCount: 5, failCount: 3, grade: "B", batteryHealth: 82, status: "Completed", notes: "Battery below 85%. Screen has minor pressure mark. Grade B assigned." },
  { id: "INS-003", intakeId: "INT-004", deviceName: "Samsung Galaxy A72", brand: "Samsung", date: "2026-03-25", inspector: "Tanim Hossain", passCount: 50, noteCount: 0, failCount: 0, grade: "A", batteryHealth: 95, status: "Completed", notes: "Perfect condition. Grade A certified." },
  { id: "INS-004", intakeId: "INT-006", deviceName: "OnePlus 9 Pro", brand: "OnePlus", date: "2026-03-27", inspector: "Ripon Ahmed", passCount: 41, noteCount: 7, failCount: 2, grade: "B", batteryHealth: 86, status: "Completed", notes: "Frame dent noted. NFC unstable. Grade B." },
  { id: "INS-005", intakeId: "INT-002", deviceName: "iPhone 13", brand: "Apple", date: "2026-03-29", inspector: "Sabbir Molla", passCount: 0, noteCount: 0, failCount: 0, grade: "A", batteryHealth: 0, status: "In Progress", notes: "Inspection in progress." },
  { id: "INS-006", intakeId: "INT-005", deviceName: "iPhone 12", brand: "Apple", date: "2026-03-29", inspector: "Tanim Hossain", passCount: 0, noteCount: 0, failCount: 0, grade: "A", batteryHealth: 0, status: "Pending", notes: "Awaiting inspection slot." },
];

// ─── Mock Accounts ────────────────────────────────────────────────────────────

const MOCK_ACCOUNTS: Account[] = [
  { id: "ACC-01", name: "Md. Rafiqul Islam", email: "rafiq@phonehub.com.bd", role: "Admin", status: "Active", lastLogin: "2026-03-29", phone: "01711-000001" },
  { id: "ACC-02", name: "Tanim Hossain", email: "tanim@phonehub.com.bd", role: "Manager", status: "Active", lastLogin: "2026-03-29", phone: "01812-000002" },
  { id: "ACC-03", name: "Sabbir Molla", email: "sabbir@phonehub.com.bd", role: "Staff", status: "Active", lastLogin: "2026-03-28", phone: "01913-000003" },
  { id: "ACC-04", name: "Ripon Ahmed", email: "ripon@phonehub.com.bd", role: "Staff", status: "Active", lastLogin: "2026-03-27", phone: "01614-000004" },
  { id: "ACC-05", name: "Sumaiya Khatun", email: "sumaiya@phonehub.com.bd", role: "Viewer", status: "Active", lastLogin: "2026-03-26", phone: "01715-000005" },
  { id: "ACC-06", name: "Zahid Hasan", email: "zahid@phonehub.com.bd", role: "Viewer", status: "Inactive", lastLogin: "2026-02-15", phone: "01611-000006" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// ─── Hooks ───────────────────────────────────────────────────────────────────

export function useProducts(filters?: {
  condition?: string;
  brand?: string;
  category?: string;
  maxPrice?: number;
  search?: string;
}) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: async () => {
      await delay(500);
      let data = [...MOCK_PRODUCTS];
      if (filters?.condition) data = data.filter(p => p.condition === filters.condition);
      if (filters?.brand) data = data.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase());
      if (filters?.category) data = data.filter(p => p.category === filters.category);
      if (filters?.maxPrice) data = data.filter(p => p.price <= filters.maxPrice!);
      if (filters?.search) data = data.filter(p => p.name.toLowerCase().includes(filters.search!.toLowerCase()) || p.brand.toLowerCase().includes(filters.search!.toLowerCase()));
      return data;
    }
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      await delay(300);
      return MOCK_PRODUCTS.find(p => p.id === id) || null;
    }
  });
}

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => { await delay(600); return MOCK_ORDERS; }
  });
}

export function useCustomers() {
  return useQuery({
    queryKey: ["customers"],
    queryFn: async () => { await delay(600); return MOCK_CUSTOMERS; }
  });
}

export function usePurchases() {
  return useQuery({
    queryKey: ["purchases"],
    queryFn: async () => { await delay(500); return MOCK_PURCHASES; }
  });
}

export function useIntakeDevices() {
  return useQuery({
    queryKey: ["intake"],
    queryFn: async () => { await delay(500); return MOCK_INTAKE; }
  });
}

export function useInspectionReports() {
  return useQuery({
    queryKey: ["inspections"],
    queryFn: async () => { await delay(500); return MOCK_INSPECTIONS; }
  });
}

export function useAccounts() {
  return useQuery({
    queryKey: ["accounts"],
    queryFn: async () => { await delay(400); return MOCK_ACCOUNTS; }
  });
}

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      await delay(400);
      const totalProducts = MOCK_PRODUCTS.length;
      const totalStock = MOCK_PRODUCTS.reduce((s, p) => s + p.stock, 0);
      const lowStock = MOCK_PRODUCTS.filter(p => p.stock > 0 && p.stock < 8).length;
      const usedInStock = MOCK_PRODUCTS.filter(p => p.category === "used").reduce((s, p) => s + p.stock, 0);
      const todayOrders = MOCK_ORDERS.filter(o => o.date.startsWith("2026-03-29")).length;
      const salesToday = MOCK_ORDERS.filter(o => o.date.startsWith("2026-03-29")).reduce((s, o) => s + o.total, 0);
      const salesMTD = MOCK_ORDERS.reduce((s, o) => s + o.total, 0);
      const costMTD = Math.round(salesMTD * 0.68);
      const profitMTD = salesMTD - costMTD;
      return {
        totalProducts,
        totalStock,
        lowStock,
        usedInStock,
        todayOrders,
        salesToday,
        profitMTD,
        salesMTD,
        profitMargin: "32%",
        salesData: [
          { month: "Oct", revenue: 680000, cost: 462000 },
          { month: "Nov", revenue: 920000, cost: 625000 },
          { month: "Dec", revenue: 1380000, cost: 938000 },
          { month: "Jan", revenue: 850000, cost: 578000 },
          { month: "Feb", revenue: 1050000, cost: 714000 },
          { month: "Mar", revenue: 1245000, cost: 847000 },
        ],
        brandSales: [
          { name: "Apple", value: 38, color: "#3b82f6" },
          { name: "Samsung", value: 32, color: "#0ea5e9" },
          { name: "Xiaomi", value: 14, color: "#f59e0b" },
          { name: "Realme", value: 8, color: "#10b981" },
          { name: "Others", value: 8, color: "#94a3b8" },
        ],
        categorySales: [
          { name: "New Phones", value: 55 },
          { name: "Used/Refurb", value: 25 },
          { name: "Imported", value: 15 },
          { name: "Accessories", value: 5 },
        ],
      };
    }
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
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
    mutationFn: async (data: unknown) => { await delay(1000); return data; },
    onSuccess: () => {
      toast({
        title: "Trade-In Request Submitted!",
        description: "We'll contact you with a quote via WhatsApp/call within 24 hours.",
      });
    }
  });
}

export function useSubmitCheckout() {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (data: unknown) => {
      await delay(1500);
      return { orderId: "ORD-" + Math.floor(1000 + Math.random() * 9000) };
    },
    onSuccess: (data) => {
      toast({
        title: "Order Placed Successfully!",
        description: `Your order #${data.orderId} is confirmed. We'll call to confirm delivery.`,
      });
    }
  });
}
