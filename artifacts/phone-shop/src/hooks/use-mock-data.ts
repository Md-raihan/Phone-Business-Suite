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

// ─── Mock Products (Bangladesh context, prices in BDT) ──────────────────────

const MOCK_PRODUCTS: Product[] = [
  // ── New Phones ────────────────────────────────────────────────────────────
  {
    id: "p1",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 135000,
    originalPrice: 145000,
    storage: "256GB",
    ram: "8GB",
    condition: "New",
    category: "new",
    stock: 12,
    tag: "Hot Deal",
    rating: 4.9,
    reviewCount: 312,
    colors: ["Natural Titanium", "Blue Titanium", "Black Titanium", "White Titanium"],
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    description: "Apple iPhone 15 Pro Max with A17 Pro chip, 48MP camera system, and titanium build. The most advanced iPhone ever.",
    specs: { screen: "6.7\" Super Retina XDR OLED", camera: "48MP Main + 12MP Ultra Wide + 12MP 5x Tele", battery: "4422 mAh", processor: "Apple A17 Pro", os: "iOS 17", weight: "221g", network: "5G", charging: "27W MagSafe" }
  },
  {
    id: "p2",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 145000,
    originalPrice: 155000,
    storage: "512GB",
    ram: "12GB",
    condition: "New",
    category: "new",
    stock: 8,
    tag: "Best Seller",
    rating: 4.8,
    reviewCount: 245,
    colors: ["Titanium Gray", "Titanium Black", "Titanium Violet", "Titanium Yellow"],
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S24 Ultra with built-in S Pen, 200MP camera, and Snapdragon 8 Gen 3. The ultimate Android powerhouse.",
    specs: { screen: "6.8\" QHD+ Dynamic AMOLED 2X", camera: "200MP Main + 12MP Ultra Wide + 50MP + 10MP", battery: "5000 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14 / One UI 6.1", weight: "232g", network: "5G", charging: "45W Wired + 15W Wireless" }
  },
  {
    id: "p3",
    name: "Samsung Galaxy A55 5G",
    brand: "Samsung",
    price: 52000,
    originalPrice: 55000,
    storage: "256GB",
    ram: "8GB",
    condition: "New",
    category: "new",
    stock: 30,
    tag: "New Arrival",
    rating: 4.6,
    reviewCount: 128,
    colors: ["Awesome Navy", "Awesome Iceblue", "Awesome Lilac"],
    imageUrl: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy A55 5G with stunning AMOLED display and pro-grade camera features at a mid-range price.",
    specs: { screen: "6.6\" FHD+ Super AMOLED 120Hz", camera: "50MP OIS + 12MP + 5MP", battery: "5000 mAh", processor: "Exynos 1480", os: "Android 14 / One UI 6.1", weight: "213g", network: "5G", charging: "25W" }
  },
  {
    id: "p4",
    name: "Xiaomi 14 Pro",
    brand: "Xiaomi",
    price: 72000,
    originalPrice: 78000,
    storage: "512GB",
    ram: "16GB",
    condition: "New",
    category: "new",
    stock: 15,
    tag: "Hot Deal",
    rating: 4.7,
    reviewCount: 189,
    colors: ["White", "Black", "Rock Grey"],
    imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800",
    description: "Xiaomi 14 Pro powered by Snapdragon 8 Gen 3 with Leica camera system and 120W HyperCharge.",
    specs: { screen: "6.73\" 2K AMOLED 120Hz", camera: "50MP Leica Main + 50MP Ultra Wide + 50MP Tele", battery: "4880 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14 / HyperOS", weight: "223g", network: "5G", charging: "120W Hyper + 50W Wireless" }
  },
  {
    id: "p5",
    name: "Realme 12 Pro+ 5G",
    brand: "Realme",
    price: 38000,
    originalPrice: 42000,
    storage: "256GB",
    ram: "12GB",
    condition: "New",
    category: "new",
    stock: 22,
    tag: "Best Seller",
    rating: 4.5,
    reviewCount: 203,
    colors: ["Navigator Beige", "Submarine Blue"],
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800",
    description: "Realme 12 Pro+ 5G with periscope telephoto camera, 120Hz curved AMOLED display and fast 67W charging.",
    specs: { screen: "6.7\" FHD+ Curved AMOLED 120Hz", camera: "50MP OIS + 8MP Periscope + 8MP Ultra Wide", battery: "5000 mAh", processor: "Snapdragon 7s Gen 2", os: "Android 14 / realme UI 5.0", weight: "196g", network: "5G", charging: "67W SuperVOOC" }
  },
  {
    id: "p6",
    name: "OPPO Reno 11 Pro 5G",
    brand: "OPPO",
    price: 55000,
    originalPrice: 59000,
    storage: "256GB",
    ram: "12GB",
    condition: "New",
    category: "new",
    stock: 18,
    tag: "New Arrival",
    rating: 4.6,
    reviewCount: 97,
    colors: ["Rock Grey", "Marble White"],
    imageUrl: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800",
    description: "OPPO Reno 11 Pro 5G features AI Portrait and AI Clear Face for stunning selfies with a sleek premium design.",
    specs: { screen: "6.74\" FHD+ AMOLED 120Hz Curved", camera: "50MP OIS + 32MP Tele + 8MP Ultra Wide", battery: "4600 mAh", processor: "MediaTek Dimensity 8200", os: "Android 14 / ColorOS 14", weight: "181g", network: "5G", charging: "80W SUPERVOOC" }
  },
  {
    id: "p7",
    name: "OnePlus 12",
    brand: "OnePlus",
    price: 88000,
    originalPrice: 95000,
    storage: "256GB",
    ram: "16GB",
    condition: "New",
    category: "new",
    stock: 7,
    tag: "Hot Deal",
    rating: 4.8,
    reviewCount: 142,
    colors: ["Flowy Emerald", "Silky Black"],
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&q=80&w=800",
    description: "OnePlus 12 with Hasselblad camera tuning, Snapdragon 8 Gen 3, and 100W SUPERVOOC charging.",
    specs: { screen: "6.82\" QHD+ AMOLED LTPO 120Hz", camera: "50MP Hasselblad + 48MP Ultra Wide + 64MP Periscope", battery: "5400 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14 / OxygenOS 14", weight: "220g", network: "5G", charging: "100W SUPERVOOC + 50W Wireless" }
  },
  {
    id: "p8",
    name: "Redmi Note 13 Pro+ 5G",
    brand: "Xiaomi",
    price: 32000,
    originalPrice: 35000,
    storage: "256GB",
    ram: "8GB",
    condition: "New",
    category: "new",
    stock: 40,
    tag: "Best Seller",
    rating: 4.6,
    reviewCount: 387,
    colors: ["Moonlight White", "Midnight Black", "Fusion Purple"],
    imageUrl: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&q=80&w=800",
    description: "Redmi Note 13 Pro+ 5G with 200MP camera, curved AMOLED display, and 120W HyperCharge at an unbeatable price.",
    specs: { screen: "6.67\" FHD+ Curved AMOLED 120Hz", camera: "200MP OIS + 8MP Ultra Wide + 2MP Macro", battery: "5000 mAh", processor: "MediaTek Dimensity 7200 Ultra", os: "Android 13 / MIUI 14", weight: "204g", network: "5G", charging: "120W HyperCharge" }
  },
  {
    id: "p9",
    name: "Vivo V29 Pro",
    brand: "Vivo",
    price: 48000,
    originalPrice: 52000,
    storage: "256GB",
    ram: "12GB",
    condition: "New",
    category: "new",
    stock: 20,
    tag: "New Arrival",
    rating: 4.5,
    reviewCount: 88,
    colors: ["Himalayan Blue", "Silk Maroon"],
    imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=800",
    description: "Vivo V29 Pro with 50MP Aura Portrait Camera, 6.78\" AMOLED display, and 80W FlashCharge.",
    specs: { screen: "6.78\" FHD+ AMOLED 120Hz", camera: "50MP OIS + 12MP + 8MP", battery: "4600 mAh", processor: "Snapdragon 778G", os: "Android 13 / Funtouch OS 13", weight: "186g", network: "4G LTE", charging: "80W FlashCharge" }
  },
  {
    id: "p10",
    name: "Samsung Galaxy S23 FE",
    brand: "Samsung",
    price: 60000,
    originalPrice: 65000,
    storage: "256GB",
    ram: "8GB",
    condition: "New",
    category: "new",
    stock: 14,
    tag: "Hot Deal",
    rating: 4.5,
    reviewCount: 165,
    colors: ["Graphite", "Cream", "Mint", "Lavender"],
    imageUrl: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S23 FE — fan edition flagship experience with Snapdragon 8 Gen 1 and 50MP camera.",
    specs: { screen: "6.4\" FHD+ Dynamic AMOLED 120Hz", camera: "50MP OIS + 12MP Ultra Wide + 8MP Tele", battery: "4500 mAh", processor: "Snapdragon 8 Gen 1", os: "Android 14 / One UI 6.0", weight: "209g", network: "5G", charging: "25W + 15W Wireless" }
  },
  // ── Imported Phones ───────────────────────────────────────────────────────
  {
    id: "imp1",
    name: "iPhone 15 (USA Version)",
    brand: "Apple",
    price: 108000,
    originalPrice: 118000,
    storage: "128GB",
    ram: "6GB",
    condition: "New",
    category: "imported",
    stock: 6,
    tag: "Imported",
    rating: 4.8,
    reviewCount: 210,
    colors: ["Black", "Blue", "Green", "Yellow", "Pink"],
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    description: "Apple iPhone 15 USA version with dual SIM support. Unlocked, pristine box condition imported directly.",
    specs: { screen: "6.1\" Super Retina XDR OLED", camera: "48MP Main + 12MP Ultra Wide", battery: "3877 mAh", processor: "Apple A16 Bionic", os: "iOS 17", weight: "171g", network: "5G", charging: "20W MagSafe" }
  },
  {
    id: "imp2",
    name: "iPhone 14 Pro (Korea Version)",
    brand: "Apple",
    price: 92000,
    originalPrice: 100000,
    storage: "256GB",
    ram: "6GB",
    condition: "New",
    category: "imported",
    stock: 5,
    tag: "Imported",
    rating: 4.7,
    reviewCount: 167,
    colors: ["Deep Purple", "Gold", "Silver", "Space Black"],
    imageUrl: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&q=80&w=800",
    description: "iPhone 14 Pro Korea version, Dynamic Island, 48MP main camera. Imported with full box.",
    specs: { screen: "6.1\" ProMotion OLED 120Hz", camera: "48MP Main + 12MP Ultra Wide + 12MP 3x Tele", battery: "3200 mAh", processor: "Apple A16 Bionic", os: "iOS 17", weight: "206g", network: "5G", charging: "27W" }
  },
  {
    id: "imp3",
    name: "Samsung Galaxy S24+ (Global)",
    brand: "Samsung",
    price: 110000,
    originalPrice: 122000,
    storage: "512GB",
    ram: "12GB",
    condition: "New",
    category: "imported",
    stock: 9,
    tag: "Imported",
    rating: 4.7,
    reviewCount: 98,
    colors: ["Cobalt Violet", "Onyx Black", "Jade Green", "Marble Gray"],
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S24+ global version with Snapdragon 8 Gen 3, 7 years of OS updates, and satellite messaging.",
    specs: { screen: "6.7\" QHD+ Dynamic AMOLED 2X 120Hz", camera: "50MP OIS + 12MP Ultra Wide + 10MP 3x Tele", battery: "4900 mAh", processor: "Snapdragon 8 Gen 3", os: "Android 14 / One UI 6.1", weight: "196g", network: "5G", charging: "45W + 15W Wireless" }
  },
  // ── Used / Refurbished ────────────────────────────────────────────────────
  {
    id: "u1",
    name: "iPhone 13 Pro",
    brand: "Apple",
    price: 70000,
    originalPrice: 110000,
    storage: "256GB",
    ram: "6GB",
    condition: "Used",
    category: "used",
    grade: "A",
    stock: 4,
    tag: "Best Seller",
    rating: 4.7,
    reviewCount: 89,
    colors: ["Sierra Blue", "Graphite", "Gold"],
    imageUrl: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800",
    description: "iPhone 13 Pro Grade A — barely used, 90%+ battery health. Complete with original box and accessories.",
    specs: { screen: "6.1\" ProMotion OLED 120Hz", camera: "12MP Main OIS + 12MP Ultra Wide + 12MP 3x Tele", battery: "3095 mAh", processor: "Apple A15 Bionic", os: "iOS 17", weight: "204g", network: "5G", charging: "27W" }
  },
  {
    id: "u2",
    name: "Samsung Galaxy S22 Ultra",
    brand: "Samsung",
    price: 58000,
    originalPrice: 130000,
    storage: "256GB",
    ram: "12GB",
    condition: "Used",
    category: "used",
    grade: "A",
    stock: 3,
    tag: "Hot Deal",
    rating: 4.6,
    reviewCount: 61,
    colors: ["Phantom Black", "White", "Burgundy"],
    imageUrl: "https://images.unsplash.com/photo-1644982647708-0b2cc3d910b7?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy S22 Ultra Grade A with built-in S Pen. Tested and certified, 85%+ battery health.",
    specs: { screen: "6.8\" QHD+ Dynamic AMOLED 2X 120Hz", camera: "108MP + 12MP Ultra Wide + 10MP + 10MP", battery: "5000 mAh", processor: "Snapdragon 8 Gen 1", os: "Android 14 / One UI 6", weight: "228g", network: "5G", charging: "45W" }
  },
  {
    id: "u3",
    name: "iPhone 12 Pro",
    brand: "Apple",
    price: 45000,
    originalPrice: 95000,
    storage: "128GB",
    ram: "6GB",
    condition: "Refurbished",
    category: "used",
    grade: "B",
    stock: 10,
    rating: 4.4,
    reviewCount: 142,
    colors: ["Pacific Blue", "Graphite", "Gold", "Silver"],
    imageUrl: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800",
    description: "iPhone 12 Pro refurbished with new battery, Grade B — minor scuffs on body, screen flawless. 6-month warranty.",
    specs: { screen: "6.1\" Super Retina XDR OLED", camera: "12MP Main OIS + 12MP Ultra Wide + 12MP 2x Tele", battery: "2815 mAh (new)", processor: "Apple A14 Bionic", os: "iOS 17", weight: "187g", network: "5G", charging: "20W" }
  },
  {
    id: "u4",
    name: "Samsung Galaxy A53 5G",
    brand: "Samsung",
    price: 22000,
    originalPrice: 42000,
    storage: "128GB",
    ram: "6GB",
    condition: "Used",
    category: "used",
    grade: "A",
    stock: 15,
    rating: 4.4,
    reviewCount: 55,
    colors: ["Awesome Black", "Awesome Blue", "Awesome Peach"],
    imageUrl: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy A53 5G Grade A — excellent condition, great for mid-range users wanting 5G.",
    specs: { screen: "6.5\" FHD+ Super AMOLED 120Hz", camera: "64MP OIS + 12MP Ultra Wide + 5MP + 5MP", battery: "5000 mAh", processor: "Exynos 1280", os: "Android 14 / One UI 6", weight: "189g", network: "5G", charging: "25W" }
  },
  {
    id: "u5",
    name: "OnePlus 10 Pro",
    brand: "OnePlus",
    price: 38000,
    originalPrice: 75000,
    storage: "256GB",
    ram: "12GB",
    condition: "Used",
    category: "used",
    grade: "B",
    stock: 6,
    rating: 4.5,
    reviewCount: 48,
    colors: ["Volcanic Black", "Emerald Forest"],
    imageUrl: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&q=80&w=800",
    description: "OnePlus 10 Pro Grade B with Hasselblad camera, 80W SUPERVOOC. Minor signs of use on back.",
    specs: { screen: "6.7\" QHD+ AMOLED LTPO 120Hz", camera: "48MP Hasselblad + 50MP Ultra Wide + 8MP Tele", battery: "5000 mAh", processor: "Snapdragon 8 Gen 1", os: "Android 13 / OxygenOS 13", weight: "200g", network: "5G", charging: "80W SUPERVOOC" }
  },
  // ── Accessories ───────────────────────────────────────────────────────────
  {
    id: "acc1",
    name: "Apple AirPods Pro (2nd Gen)",
    brand: "Apple",
    price: 28000,
    originalPrice: 32000,
    storage: "",
    ram: "",
    condition: "New",
    category: "accessory",
    stock: 25,
    tag: "Best Seller",
    rating: 4.9,
    reviewCount: 420,
    colors: ["White"],
    imageUrl: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=800",
    description: "Apple AirPods Pro 2nd Gen with Active Noise Cancellation, Adaptive Transparency, and USB-C case.",
    specs: { battery: "6 hrs ANC / 30 hrs total", charging: "MagSafe / USB-C" }
  },
  {
    id: "acc2",
    name: "Samsung 65W Super Fast Charger",
    brand: "Samsung",
    price: 3500,
    originalPrice: 4200,
    storage: "",
    ram: "",
    condition: "New",
    category: "accessory",
    stock: 80,
    tag: "Hot Deal",
    rating: 4.7,
    reviewCount: 213,
    colors: ["White", "Black"],
    imageUrl: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=800",
    description: "Samsung 65W Super Fast Charger with USB-C cable. Compatible with all USB-C devices.",
    specs: { charging: "65W PD", network: "Input: 100-240V AC" }
  },
  {
    id: "acc3",
    name: "Baseus 20000mAh Power Bank",
    brand: "Baseus",
    price: 4800,
    originalPrice: 5500,
    storage: "",
    ram: "",
    condition: "New",
    category: "accessory",
    stock: 45,
    tag: "Best Seller",
    rating: 4.6,
    reviewCount: 188,
    colors: ["Black", "White", "Blue"],
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800",
    description: "Baseus 20000mAh Power Bank with 65W PD fast charging, dual USB-A and USB-C outputs.",
    specs: { battery: "20000 mAh", charging: "65W PD Input/Output" }
  },
  {
    id: "acc4",
    name: "Samsung Galaxy Buds 2 Pro",
    brand: "Samsung",
    price: 12000,
    originalPrice: 15000,
    storage: "",
    ram: "",
    condition: "New",
    category: "accessory",
    stock: 30,
    tag: "Hot Deal",
    rating: 4.7,
    reviewCount: 156,
    colors: ["Graphite", "White", "Bora Purple"],
    imageUrl: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=800",
    description: "Samsung Galaxy Buds 2 Pro with Intelligent ANC, 360 Audio, and up to 29 hours total battery.",
    specs: { battery: "5 hrs ANC / 29 hrs total", charging: "Wireless + USB-C" }
  },
];

const MOCK_ORDERS: Order[] = [
  { id: "ORD-9932", customerName: "Rakibul Hasan", date: "2026-03-20T10:30:00Z", total: 135000, status: "Shipped", items: 1 },
  { id: "ORD-9933", customerName: "Nusrat Jahan", date: "2026-03-21T14:45:00Z", total: 90500, status: "Processing", items: 2 },
  { id: "ORD-9934", customerName: "Ariful Islam", date: "2026-03-22T09:15:00Z", total: 70000, status: "Delivered", items: 1 },
  { id: "ORD-9935", customerName: "Fatema Akter", date: "2026-03-23T16:20:00Z", total: 38000, status: "Pending", items: 1 },
  { id: "ORD-9936", customerName: "Md. Sabbir Rahman", date: "2026-03-24T11:05:00Z", total: 52000, status: "Delivered", items: 1 },
  { id: "ORD-9937", customerName: "Tanzina Sultana", date: "2026-03-25T13:00:00Z", total: 145000, status: "Processing", items: 1 },
  { id: "ORD-9938", customerName: "Imran Hossain", date: "2026-03-26T08:30:00Z", total: 32000, status: "Shipped", items: 1 },
  { id: "ORD-9939", customerName: "Mousumi Begum", date: "2026-03-27T15:10:00Z", total: 28500, status: "Pending", items: 2 },
];

const MOCK_CUSTOMERS: Customer[] = [
  { id: "C-1", name: "Rakibul Hasan", email: "rakib.hasan@gmail.com", phone: "01712-345678", orders: 3, totalSpent: 295500, joinDate: "2024-01-15" },
  { id: "C-2", name: "Nusrat Jahan", email: "nusrat.j@gmail.com", phone: "01815-678901", orders: 1, totalSpent: 90500, joinDate: "2024-11-02" },
  { id: "C-3", name: "Ariful Islam", email: "ariful@gmail.com", phone: "01911-234567", orders: 5, totalSpent: 412000, joinDate: "2023-05-20" },
  { id: "C-4", name: "Fatema Akter", email: "fatema.a@gmail.com", phone: "01712-789012", orders: 2, totalSpent: 74500, joinDate: "2024-07-08" },
  { id: "C-5", name: "Sabbir Rahman", email: "sabbir.r@gmail.com", phone: "01616-345678", orders: 4, totalSpent: 189000, joinDate: "2023-09-15" },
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

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      await delay(400);
      return {
        revenue: 8245000,
        revenueGrowth: "+12.5%",
        orders: 342,
        ordersGrowth: "+5.2%",
        inventory: 1284,
        inventoryStatus: "Healthy",
        activeCustomers: 1890,
        customersGrowth: "+18.1%",
        salesData: [
          { name: "Jan", total: 680000 },
          { name: "Feb", total: 520000 },
          { name: "Mar", total: 740000 },
          { name: "Apr", total: 810000 },
          { name: "May", total: 950000 },
          { name: "Jun", total: 1100000 },
          { name: "Jul", total: 1245000 },
        ]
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
