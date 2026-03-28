import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Package, TrendingDown, HeadphonesIcon, RefreshCw } from "lucide-react";

export function Wholesale() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full">
      <div className="bg-slate-900 text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Wholesale Program</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Partner with PhoneHub for bulk pricing on new and refurbished smartphones. Competitive rates, reliable supply, and dedicated support.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: TrendingDown, title: "Best Prices", desc: "Volume-based pricing with margins up to 30% below MSRP" },
            { icon: Package, title: "Bulk Orders", desc: "Minimum order of 10 units with flexible order frequencies" },
            { icon: HeadphonesIcon, title: "Dedicated Support", desc: "A personal account manager for your business needs" },
            { icon: RefreshCw, title: "Easy Returns", desc: "30-day return policy on defective units, no questions asked" },
          ].map((feature) => (
            <div key={feature.title} className="p-6 rounded-2xl border border-border bg-white text-center shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mx-auto mb-4">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-border p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Inquiry Submitted!</h3>
              <p className="text-muted-foreground">Our wholesale team will contact you within 1 business day to discuss your needs.</p>
              <Button className="mt-6 rounded-full" onClick={() => setSubmitted(false)}>Submit Another</Button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Wholesale Inquiry</h2>
                <p className="text-muted-foreground text-sm">Fill out the form and a member of our team will be in touch.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input required placeholder="Acme Electronics" className="h-11 bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label>Contact Name</Label>
                  <Input required placeholder="John Smith" className="h-11 bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label>Business Email</Label>
                  <Input type="email" required placeholder="john@company.com" className="h-11 bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input type="tel" required placeholder="(555) 000-0000" className="h-11 bg-slate-50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Monthly Volume (Units)</Label>
                <Select>
                  <SelectTrigger className="h-11 bg-slate-50"><SelectValue placeholder="Select range" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10-50">10 – 50 units/month</SelectItem>
                    <SelectItem value="50-200">50 – 200 units/month</SelectItem>
                    <SelectItem value="200-500">200 – 500 units/month</SelectItem>
                    <SelectItem value="500+">500+ units/month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Products of Interest</Label>
                <Textarea required placeholder="e.g. iPhone 15 series, Samsung Galaxy S24, refurbished devices under $500..." className="bg-slate-50 resize-none min-h-24" />
              </div>
              <Button type="submit" size="lg" className="w-full h-12 rounded-xl shadow-lg shadow-primary/20">Submit Inquiry</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
