import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  CheckCircle, Building2, Package, TrendingUp, Users, Truck,
  Phone, MessageCircle, ArrowRight, Star
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BRANDS = ["Apple (iPhone)", "Samsung", "Xiaomi / Redmi", "Realme", "OPPO", "Vivo", "OnePlus", "Multiple Brands"];

export function Wholesale() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [businessType, setBusinessType] = useState("");
  const [orderQty, setOrderQty] = useState("");
  const [brand, setBrand] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsPending(false);
    setSubmitted(true);
    toast({ title: "Inquiry Sent!", description: "Our wholesale team will contact you within 4 business hours." });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Inquiry Received!</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Thank you, <strong>{name}</strong>. Our B2B team will call you at <strong>{phone}</strong> within 4 business hours with pricing and availability.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button variant="outline" className="w-full rounded-xl gap-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </Button>
            </a>
            <a href="tel:01700000000" className="flex-1">
              <Button className="w-full rounded-xl gap-2"><Phone className="w-4 h-4" /> Call Now</Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white rounded-full" />
        </div>
        <div className="container max-w-5xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <Badge className="bg-white/20 text-white border-white/30 mb-4">B2B Wholesale Program</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                Bulk Phones at<br/>
                <span className="text-blue-200">Wholesale Prices</span>
              </h1>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Partner with PhoneHub for bulk orders. We supply Apple, Samsung, Xiaomi and 20+ brands to retailers,
                corporate buyers, and distributors across Bangladesh at unbeatable rates.
              </p>
              <div className="space-y-2.5">
                {[
                  "5–10% discount on orders above 10 units",
                  "15–20% discount on orders above 50 units",
                  "Dedicated account manager",
                  "Priority stock allocation",
                  "Flexible payment terms available",
                ].map(item => (
                  <div key={item} className="flex items-center gap-2 text-sm text-blue-100">
                    <CheckCircle className="w-4 h-4 text-blue-300 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-4">
              {[
                { icon: Package, label: "Min. Order", value: "5 Units", sub: "No minimum for premium" },
                { icon: TrendingUp, label: "Max Discount", value: "20% OFF", sub: "On bulk orders 50+" },
                { icon: Truck, label: "Delivery", value: "Free", sub: "On 10+ unit orders" },
                { icon: Users, label: "Active Partners", value: "200+", sub: "Across Bangladesh" },
              ].map(card => (
                <div key={card.label} className="bg-white/10 rounded-2xl p-5 text-center">
                  <card.icon className="w-8 h-8 text-blue-300 mx-auto mb-3" />
                  <p className="text-[10px] uppercase tracking-widest text-blue-300 mb-1">{card.label}</p>
                  <p className="text-2xl font-black text-white">{card.value}</p>
                  <p className="text-[10px] text-blue-300 mt-0.5">{card.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
              <h2 className="text-xl font-bold mb-1">Submit Wholesale Inquiry</h2>
              <p className="text-sm text-muted-foreground mb-6">Fill the form and our team will call you within 4 hours.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold">Full Name *</Label>
                    <Input required placeholder="Your name" className="mt-1.5 h-11 bg-slate-50" value={name} onChange={e => setName(e.target.value)} />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Company / Shop Name</Label>
                    <Input placeholder="Optional" className="mt-1.5 h-11 bg-slate-50" value={company} onChange={e => setCompany(e.target.value)} />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold">Mobile Number *</Label>
                    <Input required type="tel" placeholder="01XXXXXXXXX" className="mt-1.5 h-11 bg-slate-50" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Email Address</Label>
                    <Input type="email" placeholder="your@email.com" className="mt-1.5 h-11 bg-slate-50" value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-semibold">Business Type *</Label>
                  <Select value={businessType} onValueChange={setBusinessType}>
                    <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      {["Retailer / Shop", "Online Reseller", "Corporate Buyer", "Distributor", "Import-Export", "Other"].map(v => (
                        <SelectItem key={v} value={v}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold">Preferred Brand</Label>
                    <Select value={brand} onValueChange={setBrand}>
                      <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select brand" /></SelectTrigger>
                      <SelectContent>
                        {BRANDS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Expected Monthly Order</Label>
                    <Select value={orderQty} onValueChange={setOrderQty}>
                      <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Units per month" /></SelectTrigger>
                      <SelectContent>
                        {["5–10 units", "11–25 units", "26–50 units", "51–100 units", "100+ units"].map(v => (
                          <SelectItem key={v} value={v}>{v}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-semibold">Message / Requirements</Label>
                  <Textarea
                    placeholder="Which models, storage variants, quantities you need..."
                    className="mt-1.5 bg-slate-50 resize-none text-sm"
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending || !name || !phone || !businessType}
                  className="w-full h-12 rounded-xl font-bold text-base shadow-lg shadow-primary/20 mt-2"
                >
                  {isPending ? "Sending..." : "Send Wholesale Inquiry"}
                  {!isPending && <ArrowRight className="ml-2 w-4 h-4" />}
                </Button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h3 className="font-bold text-sm">Direct Contact</h3>
              <a href="tel:01700000000" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 transition-colors group">
                <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">B2B Hotline</p>
                  <p className="font-bold text-sm group-hover:text-primary">01700-000000</p>
                </div>
              </a>
              <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 transition-colors group">
                <div className="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">WhatsApp B2B</p>
                  <p className="font-bold text-sm group-hover:text-emerald-600">Chat on WhatsApp</p>
                </div>
              </a>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-slate-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Office Hours</p>
                  <p className="font-bold text-sm">Sat–Thu: 9AM–7PM</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-bold text-sm mb-4">What Our Partners Say</h3>
              <div className="space-y-4">
                {[
                  { name: "Mobile Zone, Dhaka", review: "Best wholesale rates in Dhaka. Very reliable supply chain.", stars: 5 },
                  { name: "iTech Sylhet", review: "Regular buyer for 2 years. Never had a single issue with quality.", stars: 5 },
                ].map(t => (
                  <div key={t.name} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex mb-1.5">
                      {[...Array(t.stars)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                    </div>
                    <p className="text-xs text-muted-foreground mb-1.5">{t.review}</p>
                    <p className="text-xs font-bold">— {t.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
