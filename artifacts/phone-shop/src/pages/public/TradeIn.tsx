import { useState } from "react";
import { useSubmitTradeIn } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  Smartphone, CheckCircle, ArrowRight, Shield, Zap, Package, HeartHandshake,
  ChevronRight, Star
} from "lucide-react";
import { Link } from "react-router-dom";

const STEPS = ["Device Info", "Condition", "Your Contact"];

const BRANDS = ["Apple", "Samsung", "Xiaomi", "Realme", "OPPO", "Vivo", "OnePlus", "Nokia", "Others"];
const MODELS: Record<string, string[]> = {
  Apple: ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14", "iPhone 13 Pro", "iPhone 13", "iPhone 12 Pro", "iPhone 12", "iPhone 11 Pro", "iPhone 11", "iPhone SE (2022)", "Older"],
  Samsung: ["Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy S23", "Galaxy S22 Ultra", "Galaxy S22", "Galaxy A55", "Galaxy A35", "Galaxy A15", "Galaxy M Series", "Older"],
  Xiaomi: ["Xiaomi 14 Pro", "Xiaomi 14", "Redmi Note 13 Pro+", "Redmi Note 13", "Redmi 13C", "Poco X6 Pro", "Poco M6 Pro", "Older"],
  Others: ["Other Model"],
};

const PRICE_ESTIMATE: Record<string, number> = {
  "iPhone 15 Pro Max": 95000,
  "iPhone 15 Pro": 80000,
  "iPhone 14 Pro Max": 72000,
  "iPhone 13 Pro": 55000,
  "iPhone 13": 45000,
  "iPhone 12 Pro": 38000,
  "Galaxy S24 Ultra": 90000,
  "Galaxy S23 Ultra": 65000,
  "Galaxy S22 Ultra": 50000,
};

export function TradeIn() {
  const submitTradeIn = useSubmitTradeIn();
  const [step, setStep] = useState(1);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [storage, setStorage] = useState("");
  const [screenCond, setScreenCond] = useState("good");
  const [powers, setPowers] = useState("yes");
  const [extraNotes, setExtraNote] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const estimate = PRICE_ESTIMATE[model] || 0;
  const adjustedEstimate = estimate
    ? screenCond === "flawless" ? estimate : screenCond === "good" ? Math.round(estimate * 0.85) : Math.round(estimate * 0.6)
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitTradeIn.mutate({ brand, model, storage, screenCond, powers, name, phone, address, extraNotes });
  };

  if (submitTradeIn.isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Trade-In Request Submitted!</h2>
          {adjustedEstimate > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-4">
              <p className="text-sm text-emerald-700">Estimated Trade-In Value</p>
              <p className="text-3xl font-black text-emerald-700 mt-1">৳{adjustedEstimate.toLocaleString()}</p>
              <p className="text-xs text-emerald-600 mt-1">*Final quote after inspection</p>
            </div>
          )}
          <p className="text-muted-foreground text-sm mb-6">
            Our team will call you at <strong>{phone}</strong> within 24 hours to confirm pickup and finalize the price.
          </p>
          <div className="space-y-3">
            <Link to="/products">
              <Button className="w-full rounded-xl font-bold">Browse New Phones</Button>
            </Link>
            <Link to="/">
              <Button variant="outline" className="w-full rounded-xl">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full -translate-y-1/2 translate-x-1/4" />
        </div>
        <div className="container max-w-4xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 mb-4">Trade-In Program</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Sell Your Old Phone &<br/>
                <span className="text-emerald-400">Get Instant Cash</span>
              </h1>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                We buy all brands — Apple, Samsung, Xiaomi, OPPO, Vivo & more.
                Free pickup from your home anywhere in Dhaka.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Zap, text: "Quote in 5 mins" },
                  { icon: Package, text: "Free home pickup" },
                  { icon: HeartHandshake, text: "Best market rates" },
                  { icon: Shield, text: "Safe & trusted" },
                ].map(item => (
                  <div key={item.text} className="flex items-center gap-2 text-sm text-slate-300">
                    <item.icon className="w-4 h-4 text-emerald-400 shrink-0" />
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden md:flex flex-col gap-3">
              {[
                { model: "iPhone 13 Pro", storage: "256GB", grade: "A", price: "৳55,000" },
                { model: "Samsung S22 Ultra", storage: "256GB", grade: "A", price: "৳50,000" },
                { model: "Xiaomi 13 Pro", storage: "256GB", grade: "B", price: "৳32,000" },
              ].map(item => (
                <div key={item.model} className="bg-white/10 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">{item.model}</p>
                    <p className="text-xs text-slate-400">{item.storage} · Grade {item.grade}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-400 font-bold">{item.price}</p>
                    <p className="text-[10px] text-slate-400">Trade-In Value</p>
                  </div>
                </div>
              ))}
              <p className="text-[10px] text-slate-500 text-center">*Sample estimates. Actual may vary.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="container max-w-xl mx-auto px-4 -mt-6 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 md:p-8">

          {/* Step Indicator */}
          <div className="flex items-center mb-8">
            {STEPS.map((s, idx) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`flex items-center gap-2 ${idx + 1 <= step ? "text-primary" : "text-slate-400"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors shrink-0 ${
                    step > idx + 1 ? "bg-primary text-white" :
                    step === idx + 1 ? "bg-primary text-white ring-4 ring-primary/20" :
                    "bg-slate-100 text-slate-400"
                  }`}>
                    {step > idx + 1 ? <CheckCircle className="w-4 h-4" /> : idx + 1}
                  </div>
                  <span className="text-xs font-semibold hidden sm:block">{s}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 rounded ${step > idx + 1 ? "bg-primary" : "bg-slate-100"}`} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Device Info */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold mb-1">Tell us about your phone</h3>
                  <p className="text-sm text-muted-foreground">Select your device details to get an instant estimate.</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-semibold">Brand</Label>
                    <Select value={brand} onValueChange={v => { setBrand(v); setModel(""); }}>
                      <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select brand" /></SelectTrigger>
                      <SelectContent>
                        {BRANDS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Model</Label>
                    <Select value={model} onValueChange={setModel} disabled={!brand}>
                      <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select model" /></SelectTrigger>
                      <SelectContent>
                        {(MODELS[brand] || MODELS.Others).map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Storage</Label>
                    <Select value={storage} onValueChange={setStorage}>
                      <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select storage" /></SelectTrigger>
                      <SelectContent>
                        {["64GB", "128GB", "256GB", "512GB", "1TB"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Live estimate */}
                  {model && adjustedEstimate > 0 && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                      <p className="text-xs text-emerald-600 font-medium">Estimated Trade-In Value</p>
                      <p className="text-2xl font-black text-emerald-700 mt-1">৳{adjustedEstimate.toLocaleString()}</p>
                      <p className="text-[10px] text-emerald-500 mt-0.5">*Final price confirmed after inspection</p>
                    </div>
                  )}
                </div>
                <Button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!brand || !model || !storage}
                  className="w-full h-12 rounded-xl font-bold mt-2"
                >
                  Continue <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            )}

            {/* Step 2: Condition */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold mb-1">What's the condition?</h3>
                  <p className="text-sm text-muted-foreground">Be honest — we'll verify during pickup.</p>
                </div>

                <div>
                  <Label className="text-sm font-semibold mb-3 block">Does it power on normally?</Label>
                  <RadioGroup value={powers} onValueChange={setPowers} className="flex gap-4">
                    {["yes", "no"].map(v => (
                      <div key={v} className={`flex items-center gap-2 border-2 rounded-xl px-5 py-3.5 flex-1 cursor-pointer transition-colors ${powers === v ? "border-primary bg-primary/5" : "border-slate-200 hover:border-slate-300"}`}>
                        <RadioGroupItem value={v} id={`power-${v}`} />
                        <Label htmlFor={`power-${v}`} className="cursor-pointer capitalize font-semibold">{v === "yes" ? "✅ Yes" : "❌ No"}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div>
                  <Label className="text-sm font-semibold mb-3 block">Screen Condition</Label>
                  <RadioGroup value={screenCond} onValueChange={setScreenCond} className="space-y-2">
                    {[
                      { value: "flawless", emoji: "✨", title: "Flawless", desc: "No scratches at all — looks brand new" },
                      { value: "good", emoji: "👍", title: "Good", desc: "Light scratches, invisible when screen is on" },
                      { value: "cracked", emoji: "💔", title: "Cracked / Broken", desc: "Visible cracks, chips or dead pixels" },
                    ].map(opt => (
                      <div key={opt.value} className={`flex items-start gap-3 border-2 rounded-xl p-4 cursor-pointer transition-all ${screenCond === opt.value ? "border-primary bg-primary/5" : "border-slate-200 hover:border-slate-300"}`}>
                        <RadioGroupItem value={opt.value} id={`screen-${opt.value}`} className="mt-0.5" />
                        <Label htmlFor={`screen-${opt.value}`} className="cursor-pointer flex-1">
                          <span className="font-bold block text-sm">{opt.emoji} {opt.title}</span>
                          <span className="text-xs text-muted-foreground mt-0.5 block">{opt.desc}</span>
                        </Label>
                        {adjustedEstimate > 0 && (
                          <span className="text-xs font-bold text-emerald-600 shrink-0">
                            {opt.value === "flawless" ? "Best price" : opt.value === "good" ? "-15%" : "-40%"}
                          </span>
                        )}
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div>
                  <Label className="text-sm font-semibold mb-1.5 block">Additional Notes (optional)</Label>
                  <Textarea
                    placeholder="E.g. slight dent on corner, charging port loose..."
                    className="resize-none bg-slate-50 text-sm"
                    rows={3}
                    value={extraNotes}
                    onChange={e => setExtraNote(e.target.value)}
                  />
                </div>

                {adjustedEstimate > 0 && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                    <p className="text-xs text-emerald-600">Adjusted Estimate ({screenCond})</p>
                    <p className="text-2xl font-black text-emerald-700">৳{adjustedEstimate.toLocaleString()}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1 h-12 rounded-xl">Back</Button>
                  <Button type="button" onClick={() => setStep(3)} className="flex-[2] h-12 rounded-xl font-bold">
                    Continue <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Contact */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold mb-1">Your Contact Details</h3>
                  <p className="text-sm text-muted-foreground">We'll call to confirm pickup and finalize the price.</p>
                </div>

                {adjustedEstimate > 0 && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">{model} · {storage}</p>
                      <p className="text-sm font-bold text-foreground">Estimated Trade-In</p>
                    </div>
                    <p className="text-xl font-black text-emerald-600">৳{adjustedEstimate.toLocaleString()}</p>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-semibold">Full Name</Label>
                    <Input
                      required
                      placeholder="আপনার নাম / Your name"
                      className="mt-1.5 h-11 bg-slate-50"
                      value={name}
                      onChange={e => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Mobile Number (for WhatsApp/call)</Label>
                    <Input
                      required
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      className="mt-1.5 h-11 bg-slate-50"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Your Address (Pickup Location)</Label>
                    <Textarea
                      required
                      placeholder="House/Road/Area, City"
                      className="mt-1.5 bg-slate-50 resize-none text-sm"
                      rows={3}
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1 h-12 rounded-xl">Back</Button>
                  <Button
                    type="submit"
                    disabled={submitTradeIn.isPending || !name || !phone || !address}
                    className="flex-[2] h-12 rounded-xl font-bold shadow-lg shadow-primary/20"
                  >
                    {submitTradeIn.isPending ? "Submitting..." : "Submit Trade-In Request"}
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Testimonials */}
        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {[
            { name: "Rakibul H.", review: "Got ৳55,000 for my iPhone 13 Pro. Fast pickup and payment!", stars: 5 },
            { name: "Nusrat J.", review: "Very honest pricing, no hidden deductions. Recommended!", stars: 5 },
            { name: "Sabbir R.", review: "Easy process — filled the form and they called within an hour.", stars: 5 },
          ].map(t => (
            <div key={t.name} className="bg-white rounded-2xl border border-slate-200 p-4">
              <div className="flex mb-2">
                {[...Array(t.stars)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-xs text-muted-foreground mb-2">{t.review}</p>
              <p className="text-xs font-bold">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
