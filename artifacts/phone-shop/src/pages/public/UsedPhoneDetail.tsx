import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProduct } from "@/hooks/use-mock-data";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  ChevronDown, ChevronRight, CheckCircle2, XCircle, AlertCircle, ShieldCheck,
  Phone, MessageCircle, Star, Smartphone, RotateCcw, Package, Zap, Wifi,
  Volume2, Cpu, Droplets, Wrench, Camera, Battery, Info, ArrowLeft,
  Eye, RefreshCw, Clock, MapPin, ScanLine
} from "lucide-react";

// ─── Static inspection data (would come from backend in production) ──────────

interface InspectionItem {
  name: string;
  status: "pass" | "warn" | "fail" | "info";
  note: string;
}

const INSPECTION_REPORT: { section: string; icon: typeof Screen; items: InspectionItem[] }[] = [
  {
    section: "Display & Touchscreen",
    icon: Smartphone,
    items: [
      { name: "Display brightness", status: "pass", note: "Full brightness — no hotspots or dim patches" },
      { name: "Touch sensitivity", status: "pass", note: "100% responsive, no dead zones detected" },
      { name: "Screen burn-in", status: "pass", note: "No burn-in visible at high brightness" },
      { name: "Screen cracks / chips", status: "pass", note: "Screen glass intact, no cracks" },
      { name: "Display uniformity", status: "warn", note: "Very faint pressure mark near bottom-left — not visible in normal use" },
    ],
  },
  {
    section: "Camera System",
    icon: Camera,
    items: [
      { name: "Rear camera sharpness", status: "pass", note: "All rear cameras tested — sharp, no blur" },
      { name: "Front camera", status: "pass", note: "Selfie camera clear, autofocus working" },
      { name: "Flash / Torch", status: "pass", note: "LED flash functioning at full brightness" },
      { name: "Video recording", status: "pass", note: "4K video recording tested and confirmed" },
      { name: "OIS / Stabilization", status: "pass", note: "Optical image stabilization active" },
    ],
  },
  {
    section: "Battery & Charging",
    icon: Battery,
    items: [
      { name: "Battery health", status: "pass", note: "89% original capacity" },
      { name: "Battery replacement", status: "info", note: "Original factory battery — not replaced" },
      { name: "Wired charging", status: "pass", note: "Fast charging 27W confirmed" },
      { name: "Wireless charging", status: "pass", note: "MagSafe wireless charging functional" },
      { name: "Battery drain rate", status: "pass", note: "Normal consumption within spec" },
    ],
  },
  {
    section: "Speaker & Microphone",
    icon: Volume2,
    items: [
      { name: "Loudspeaker", status: "pass", note: "Stereo speakers clear at full volume" },
      { name: "Earpiece speaker", status: "pass", note: "Earpiece clean and audible" },
      { name: "Main microphone", status: "pass", note: "Mic picks up voice clearly" },
      { name: "Secondary mic", status: "pass", note: "Noise-cancellation mic tested" },
    ],
  },
  {
    section: "Connectivity",
    icon: Wifi,
    items: [
      { name: "WiFi (2.4GHz / 5GHz)", status: "pass", note: "Both bands connecting and stable" },
      { name: "Bluetooth 5.3", status: "pass", note: "Pairing tested with headset" },
      { name: "5G / LTE signal", status: "pass", note: "SIM slot tested — signal normal" },
      { name: "NFC", status: "pass", note: "NFC chip detected and functional" },
      { name: "GPS / Location", status: "pass", note: "GPS lock acquired within 8 seconds" },
    ],
  },
  {
    section: "Sensors",
    icon: Cpu,
    items: [
      { name: "Face ID / Biometric", status: "pass", note: "Face recognition working normally" },
      { name: "Gyroscope", status: "pass", note: "Orientation sensors calibrated" },
      { name: "Ambient light sensor", status: "pass", note: "Auto-brightness responsive" },
      { name: "Proximity sensor", status: "pass", note: "Screen blanks during calls" },
      { name: "Accelerometer", status: "pass", note: "Motion tracking accurate" },
    ],
  },
  {
    section: "Physical Condition",
    icon: Eye,
    items: [
      { name: "Water damage indicators", status: "pass", note: "All LCI stickers white — no liquid exposure" },
      { name: "Disassembly status", status: "pass", note: "No evidence of unauthorised opening" },
      { name: "Charging port", status: "pass", note: "Lightning port clean, no corrosion" },
      { name: "Side buttons", status: "pass", note: "Power + volume buttons fully functional" },
      { name: "Body / Frame", status: "warn", note: "Light micro-scratch on titanium frame — Grade B" },
    ],
  },
  {
    section: "Parts History",
    icon: Wrench,
    items: [
      { name: "Screen replacement", status: "pass", note: "Original OEM screen — never replaced" },
      { name: "Battery replacement", status: "pass", note: "Original factory battery" },
      { name: "Back glass / Cover", status: "pass", note: "Original — no replacement" },
      { name: "Logic board", status: "pass", note: "Verified original Apple board" },
      { name: "Camera module", status: "pass", note: "All cameras are original OEM units" },
    ],
  },
];

const DEVICE_INFO = {
  gradeBadge: "95",
  gradeLabel: "B+",
  appearanceScore: 9.2,
  functionGrade: "A",
  batteryHealth: 89,
  batteryReplaced: false,
  activationDate: "March 2023",
  simType: "Dual SIM (Nano-SIM + eSIM)",
  network: "5G / 4G LTE / 3G / 2G",
  imei: "35123456789****",
  countryVersion: "China / Asia-Pacific",
  warranty: "6 months PhoneHub warranty",
  returnPolicy: "7-day hassle-free return",
  inspectedBy: "PhoneHub Tech Lab",
  inspectionDate: "March 15, 2026",
  reportId: "PHB-INS-20260315-U1",
};

const PHOTO_LABELS = [
  { label: "Front View", note: "Screen in perfect condition" },
  { label: "Back Panel", note: "Light micro-scratch on frame" },
  { label: "Charging Port", note: "Clean, no debris" },
  { label: "Side Frame", note: "Minor scuff visible on corner" },
  { label: "Camera Module", note: "Lenses clear, no scratches" },
  { label: "Speaker Grille", note: "Intact, no damage" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatusIcon({ status }: { status: InspectionItem["status"] }) {
  if (status === "pass") return <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />;
  if (status === "warn") return <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />;
  if (status === "fail") return <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />;
  return <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />;
}

function StatusBadge({ status }: { status: InspectionItem["status"] }) {
  const map = {
    pass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warn: "bg-amber-50 text-amber-700 border-amber-200",
    fail: "bg-red-50 text-red-700 border-red-200",
    info: "bg-blue-50 text-blue-700 border-blue-200",
  };
  const label = { pass: "Pass", warn: "Note", fail: "Fail", info: "Info" };
  return (
    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0", map[status])}>
      {label[status]}
    </span>
  );
}

function ExpandableSection({
  title, icon: Icon, children, defaultOpen = false,
}: {
  title: string; icon: React.ElementType; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
            <Icon className="w-4 h-4 text-slate-600" />
          </div>
          <span className="font-semibold text-sm">{title}</span>
        </div>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="px-5 pb-5 border-t border-slate-100">{children}</div>}
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export function UsedPhoneDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading } = useProduct(id || "");
  const addItem = useCartStore(state => state.addItem);
  const { toast } = useToast();
  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const images = [product?.imageUrl || "", product?.imageUrl || ""];

  const handleAddToCart = () => {
    if (!product) return;
    addItem({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl });
    setAddedToCart(true);
    toast({ title: "Added to Cart", description: `${product.name} added successfully.` });
  };

  if (isLoading) {
    return (
      <div className="container max-w-5xl mx-auto px-4 py-10">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse mb-6" />
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="aspect-square bg-slate-200 rounded-3xl animate-pulse" />
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-8 bg-slate-200 rounded animate-pulse" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container max-w-5xl mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground mb-4">Device not found.</p>
        <Link to="/used-phones"><Button>Browse Used Phones</Button></Link>
      </div>
    );
  }

  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  const savingsPct = product.originalPrice ? Math.round((savings / product.originalPrice) * 100) : 0;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="container max-w-5xl mx-auto px-4 py-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/used-phones" className="hover:text-foreground transition-colors">Used &amp; Refurbished</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground font-medium truncate">{product.name}</span>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-4 py-6 space-y-6">

        {/* ── Top Section ──────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-5 gap-6">

          {/* Image Gallery */}
          <div className="lg:col-span-2 space-y-3">
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden aspect-square flex items-center justify-center p-8 relative">
              <img
                src={images[activeImage] || product.imageUrl}
                alt={product.name}
                className="object-contain w-full h-full"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <div className="bg-slate-900 text-white rounded-xl px-3 py-2 text-center shadow-lg">
                  <p className="text-2xl font-black leading-none">{DEVICE_INFO.gradeBadge}</p>
                  <p className="text-[10px] font-bold text-slate-300 mt-0.5">Grade {DEVICE_INFO.gradeLabel}</p>
                </div>
              </div>
              {product.condition === "Refurbished" && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-blue-600 text-white border-none">Refurbished</Badge>
                </div>
              )}
            </div>

            {/* Thumbnail strip — photo labels */}
            <div className="grid grid-cols-3 gap-2">
              {PHOTO_LABELS.slice(0, 6).map((ph, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i % images.length)}
                  className={cn(
                    "rounded-xl overflow-hidden border-2 transition-all aspect-square bg-white flex flex-col items-center justify-center p-2 gap-1",
                    activeImage === (i % images.length) ? "border-primary shadow-md" : "border-slate-200 hover:border-slate-400"
                  )}
                >
                  <img src={product.imageUrl} alt={ph.label} className="w-full h-10 object-contain opacity-80" />
                  <p className="text-[9px] text-muted-foreground font-medium text-center leading-tight">{ph.label}</p>
                </button>
              ))}
            </div>

            {/* Inspection seal */}
            <div className="bg-white rounded-2xl border border-emerald-200 p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="font-bold text-sm text-emerald-800">60-Point Certified</p>
                <p className="text-xs text-emerald-600">{DEVICE_INFO.inspectionDate} · Report #{DEVICE_INFO.reportId.slice(-8)}</p>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-3 space-y-4">

            {/* Title + Rating */}
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{product.brand}</span>
                {product.tag && (
                  <Badge className="text-[10px] px-2 py-0.5 bg-rose-100 text-rose-700 border-rose-200">{product.tag}</Badge>
                )}
              </div>
              <h1 className="text-2xl font-bold leading-tight mb-2">{product.name}</h1>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("w-3.5 h-3.5", i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200")} />
                  ))}
                </div>
                <span className="text-sm font-semibold">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-5 text-white">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-3xl font-black">৳{product.price.toLocaleString("en-BD")}</span>
                {product.originalPrice && (
                  <span className="text-slate-400 line-through text-base mb-0.5">৳{product.originalPrice.toLocaleString("en-BD")}</span>
                )}
              </div>
              {savings > 0 && (
                <p className="text-emerald-400 text-sm font-semibold">
                  Save ৳{savings.toLocaleString("en-BD")} ({savingsPct}% off original new price)
                </p>
              )}
              <p className="text-slate-400 text-xs mt-1">vs. new price · Includes 6-month warranty</p>
            </div>

            {/* Quick Scores */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Appearance", value: `${DEVICE_INFO.appearanceScore}/10`, color: "text-blue-600 bg-blue-50 border-blue-200", icon: Eye },
                { label: "Function", value: `Grade ${DEVICE_INFO.functionGrade}`, color: "text-emerald-600 bg-emerald-50 border-emerald-200", icon: Cpu },
                { label: "Battery", value: `${DEVICE_INFO.batteryHealth}%`, color: "text-amber-600 bg-amber-50 border-amber-200", icon: Battery },
              ].map(s => (
                <div key={s.label} className={cn("rounded-2xl border p-4 text-center", s.color)}>
                  <s.icon className="w-4 h-4 mx-auto mb-1.5" />
                  <p className="font-black text-lg leading-none mb-1">{s.value}</p>
                  <p className="text-[11px] font-semibold opacity-80">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Device info grid */}
            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
              {[
                { icon: Battery, label: "Battery Health", value: `${DEVICE_INFO.batteryHealth}% · ${DEVICE_INFO.batteryReplaced ? "Replaced" : "Original"}` },
                { icon: Clock, label: "Activated", value: DEVICE_INFO.activationDate },
                { icon: ScanLine, label: "SIM Type", value: DEVICE_INFO.simType },
                { icon: Wifi, label: "Network", value: DEVICE_INFO.network },
                { icon: Smartphone, label: "IMEI", value: DEVICE_INFO.imei },
                { icon: MapPin, label: "Region / Version", value: DEVICE_INFO.countryVersion },
                { icon: Package, label: "Storage", value: `${product.ram} RAM · ${product.storage}` },
              ].map(row => (
                <div key={row.label} className="flex items-center gap-3 px-5 py-3.5">
                  <row.icon className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-sm text-muted-foreground w-36 shrink-0">{row.label}</span>
                  <span className="text-sm font-semibold">{row.value}</span>
                </div>
              ))}
            </div>

            {/* Warranty + Return */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-3 bg-white rounded-2xl border border-slate-200 p-4">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-blue-900">Warranty</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{DEVICE_INFO.warranty}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white rounded-2xl border border-slate-200 p-4">
                <RotateCcw className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-emerald-900">Returns</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{DEVICE_INFO.returnPolicy}</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 pt-1">
              <Button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className="w-full h-13 text-base font-bold rounded-2xl shadow-lg shadow-primary/20"
              >
                {addedToCart ? <><CheckCircle2 className="mr-2 w-5 h-5" /> Added to Cart</> : "Add to Cart — ৳" + product.price.toLocaleString("en-BD")}
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full h-11 rounded-xl gap-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 font-semibold">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </Button>
                </a>
                <a href="tel:01700000000">
                  <Button variant="outline" className="w-full h-11 rounded-xl gap-2 font-semibold">
                    <Phone className="w-4 h-4" /> Call Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Grade Legend ─────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
            <Info className="w-4 h-4 text-muted-foreground" /> Grade Guide — What Does <span className="bg-slate-900 text-white px-2 py-0.5 rounded-lg font-black mx-1">95-B+</span> Mean?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { grade: "99-S", label: "Like New", desc: "No visible marks. Complete accessories. &lt;6 months old.", color: "border-emerald-300 bg-emerald-50", textColor: "text-emerald-800" },
              { grade: "95-A", label: "Excellent", desc: "Minimal micro-scratches only visible under strong light.", color: "border-blue-300 bg-blue-50", textColor: "text-blue-800" },
              { grade: "90-B+", label: "Very Good", desc: "Light scratches on frame, screen flawless. Functional 100%.", color: "border-violet-300 bg-violet-50", textColor: "text-violet-800" },
              { grade: "80-B", label: "Good", desc: "Visible wear on body/back, screen may have minor marks.", color: "border-amber-300 bg-amber-50", textColor: "text-amber-800" },
            ].map(g => (
              <div key={g.grade} className={cn("rounded-xl border p-4", g.color)}>
                <div className={cn("font-black text-lg mb-1", g.textColor)}>{g.grade}</div>
                <div className={cn("font-bold text-sm mb-1", g.textColor)}>{g.label}</div>
                <p className="text-xs text-muted-foreground" dangerouslySetInnerHTML={{ __html: g.desc }} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Full Inspection Report ───────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" /> Full Inspection Report
            </h2>
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-white border border-slate-200 rounded-full px-3 py-1.5">
              <ScanLine className="w-3.5 h-3.5" />
              ID: {DEVICE_INFO.reportId}
            </div>
          </div>

          {/* Summary bar */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-4 grid grid-cols-3 gap-4 text-center">
            {[
              { count: 35, label: "Passed", color: "text-emerald-700", bg: "bg-emerald-100" },
              { count: 3, label: "Notes", color: "text-amber-700", bg: "bg-amber-100" },
              { count: 0, label: "Failed", color: "text-red-700", bg: "bg-red-100" },
            ].map(s => (
              <div key={s.label}>
                <div className={cn("text-3xl font-black mb-1", s.color)}>{s.count}</div>
                <div className={cn("text-xs font-semibold px-3 py-1 rounded-full inline-block", s.bg, s.color)}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Expandable inspection sections */}
          <div className="space-y-3">
            {INSPECTION_REPORT.map((section, idx) => (
              <ExpandableSection key={section.section} title={section.section} icon={section.icon} defaultOpen={idx === 0}>
                <div className="space-y-2 mt-4">
                  {section.items.map(item => (
                    <div key={item.name} className="flex items-start justify-between gap-3 py-2.5 border-b border-slate-100 last:border-0">
                      <div className="flex items-start gap-2.5 flex-1 min-w-0">
                        <StatusIcon status={item.status} />
                        <div>
                          <p className="text-sm font-semibold leading-tight">{item.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.note}</p>
                        </div>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))}
                </div>
              </ExpandableSection>
            ))}
          </div>
        </div>

        {/* ── Cosmetic Photo Gallery ───────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
            <Camera className="w-4 h-4 text-muted-foreground" /> Cosmetic Condition — Actual Photos
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Photos taken by our inspection team. Any defects visible are documented below.</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {PHOTO_LABELS.map((ph, i) => (
              <div key={i} className="space-y-1.5">
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 relative">
                  <img
                    src={product.imageUrl}
                    alt={ph.label}
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity cursor-zoom-in"
                  />
                  {i === 1 || i === 3 ? (
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                      <AlertCircle className="w-3 h-3 text-white" />
                    </div>
                  ) : (
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <p className="text-[10px] font-semibold text-center text-slate-600">{ph.label}</p>
                <p className="text-[9px] text-center text-muted-foreground leading-tight">{ph.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Device Specs ─────────────────────────────────────────────── */}
        <ExpandableSection title="Full Technical Specifications" icon={Smartphone}>
          <div className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {Object.entries(product.specs).filter(([, v]) => v).map(([key, value]) => (
              <div key={key} className="flex items-start gap-2 py-2 border-b border-slate-100">
                <span className="text-sm text-muted-foreground capitalize w-28 shrink-0">{key.replace(/([A-Z])/g, ' $1')}</span>
                <span className="text-sm font-semibold">{value as string}</span>
              </div>
            ))}
          </div>
        </ExpandableSection>

        {/* ── Disclaimer ───────────────────────────────────────────────── */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-sm text-amber-900 mb-2">Used Device Disclaimer — Please Read</h3>
              <div className="text-xs text-amber-800 space-y-2 leading-relaxed">
                <p>
                  <strong>Normal Wear:</strong> All second-hand devices show some signs of normal use such as micro-scratches on the frame, minor scuffs on buttons, or light marks on the back panel. These are accurately documented in the grade score and cosmetic photos above.
                </p>
                <p>
                  <strong>Battery:</strong> Used phone batteries will have reduced capacity compared to brand-new. Our certified devices maintain ≥85% battery health. The displayed battery percentage was measured using certified diagnostic tools at the time of inspection.
                </p>
                <p>
                  <strong>Photos:</strong> Product photos include actual inspection images. Some listing photos may use stock images for clarity — refer to the Cosmetic Condition gallery above for actual device condition.
                </p>
                <p>
                  <strong>Software:</strong> Devices are factory reset and fully erased before sale. All devices run the latest compatible OS version.
                </p>
                <p>
                  <strong>Warranty:</strong> PhoneHub's {DEVICE_INFO.warranty} covers manufacturing defects and hardware failures. Physical damage after purchase and liquid damage are not covered.
                </p>
                <p>
                  <strong>Returns:</strong> {DEVICE_INFO.returnPolicy} — device must be returned in the same condition as sold with all included accessories.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom CTA ───────────────────────────────────────────────── */}
        <div className="bg-slate-900 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-bold text-lg">{product.name}</p>
            <p className="text-slate-400 text-sm">Grade {DEVICE_INFO.gradeLabel} · {product.storage} · {DEVICE_INFO.batteryHealth}% Battery</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white font-black text-2xl">৳{product.price.toLocaleString("en-BD")}</p>
              {product.originalPrice && <p className="text-slate-400 text-sm line-through">৳{product.originalPrice.toLocaleString("en-BD")}</p>}
            </div>
            <Button
              onClick={handleAddToCart}
              disabled={addedToCart}
              size="lg"
              className="rounded-xl px-8 font-bold whitespace-nowrap"
            >
              {addedToCart ? "In Cart ✓" : "Buy Now"}
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
