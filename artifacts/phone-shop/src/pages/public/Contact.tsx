import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Phone, MessageCircle, MapPin, Clock, Mail, CheckCircle, ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TOPICS = [
  "Product Inquiry",
  "Order / Tracking",
  "Trade-In",
  "Wholesale",
  "Warranty / Repair",
  "Return / Exchange",
  "Other",
];

export function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsPending(false);
    setSubmitted(true);
    toast({ title: "Message Sent!", description: "We'll reply within a few hours." });
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 py-10 text-center max-w-2xl">
          <h1 className="text-3xl font-bold mb-3">Contact Us</h1>
          <p className="text-muted-foreground text-sm">
            Have questions about a product, order, or trade-in? We're here to help via call, WhatsApp or message.
          </p>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-4 md:px-6 py-10">
        <div className="grid lg:grid-cols-5 gap-8">

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-5">

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a href="tel:01700000000" className="bg-primary text-white rounded-2xl p-5 flex flex-col items-center gap-2 text-center hover:bg-primary/90 transition-colors group">
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Call Us</p>
                  <p className="text-xs text-blue-100">01700-000000</p>
                </div>
              </a>
              <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer" className="bg-emerald-600 text-white rounded-2xl p-5 flex flex-col items-center gap-2 text-center hover:bg-emerald-700 transition-colors group">
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">WhatsApp</p>
                  <p className="text-xs text-emerald-100">Chat instantly</p>
                </div>
              </a>
            </div>

            {/* Info Cards */}
            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
              {[
                {
                  icon: MapPin,
                  title: "Visit Our Shop",
                  lines: ["Shop #12, Level 3, Bashundhara City", "Panthapath, Dhaka 1205"],
                  color: "text-blue-600 bg-blue-50",
                },
                {
                  icon: Phone,
                  title: "Phone & WhatsApp",
                  lines: ["01700-000000 (Sales)", "01800-000000 (Support)"],
                  color: "text-emerald-600 bg-emerald-50",
                },
                {
                  icon: Mail,
                  title: "Email",
                  lines: ["support@phonehub.com.bd", "wholesale@phonehub.com.bd"],
                  color: "text-violet-600 bg-violet-50",
                },
                {
                  icon: Clock,
                  title: "Business Hours",
                  lines: ["Saturday – Thursday: 9:00 AM – 9:00 PM", "Friday: 2:00 PM – 9:00 PM"],
                  color: "text-amber-600 bg-amber-50",
                },
              ].map(item => (
                <div key={item.title} className="flex items-start gap-4 p-5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">{item.title}</p>
                    {item.lines.map(line => (
                      <p key={line} className="text-xs text-muted-foreground">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="h-40 bg-slate-100 flex items-center justify-center relative">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-semibold">Bashundhara City</p>
                  <p className="text-xs text-muted-foreground">Panthapath, Dhaka</p>
                </div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=60&w=800')] bg-cover bg-center opacity-10" />
              </div>
              <div className="p-4 flex gap-2">
                <a
                  href="https://maps.google.com/?q=Bashundhara+City+Dhaka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="outline" className="w-full text-xs h-9 gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Get Directions
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold mb-2">Message Sent!</h2>
                <p className="text-sm text-muted-foreground mb-6 max-w-sm">
                  Thank you, <strong>{name}</strong>. We'll reply via call or email within a few hours.
                  For faster response, WhatsApp us directly.
                </p>
                <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer">
                  <Button className="rounded-xl gap-2 font-bold">
                    <MessageCircle className="w-4 h-4" /> Message on WhatsApp
                  </Button>
                </a>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
                <h2 className="text-xl font-bold mb-1">Send Us a Message</h2>
                <p className="text-sm text-muted-foreground mb-6">We reply within 2–4 business hours.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-semibold">Your Name *</Label>
                      <Input required placeholder="Full name" className="mt-1.5 h-11 bg-slate-50" value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    <div>
                      <Label className="text-sm font-semibold">Mobile Number *</Label>
                      <Input required type="tel" placeholder="01XXXXXXXXX" className="mt-1.5 h-11 bg-slate-50" value={phone} onChange={e => setPhone(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Email Address</Label>
                    <Input type="email" placeholder="your@email.com" className="mt-1.5 h-11 bg-slate-50" value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Topic *</Label>
                    <Select value={topic} onValueChange={setTopic}>
                      <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="What is this about?" /></SelectTrigger>
                      <SelectContent>
                        {TOPICS.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Message *</Label>
                    <Textarea
                      required
                      placeholder="Write your message or question here..."
                      className="mt-1.5 bg-slate-50 resize-none text-sm"
                      rows={5}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isPending || !name || !phone || !topic || !message}
                    className="w-full h-12 rounded-xl font-bold text-base shadow-lg shadow-primary/20 mt-2"
                  >
                    {isPending ? "Sending..." : "Send Message"}
                    {!isPending && <ArrowRight className="ml-2 w-4 h-4" />}
                  </Button>
                </form>

                {/* FAQs */}
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Frequently Asked</p>
                  <div className="space-y-3">
                    {[
                      { q: "Do you deliver outside Dhaka?", a: "Yes! We deliver nationwide via courier. 24–48 hours." },
                      { q: "Is there a warranty on used phones?", a: "Yes, all used devices carry 3–6 months warranty." },
                      { q: "Can I return a phone?", a: "7-day exchange policy on all products." },
                      { q: "Do you accept bKash or Nagad?", a: "Yes, we accept bKash, Nagad, and bank transfer." },
                    ].map(faq => (
                      <div key={faq.q} className="bg-slate-50 rounded-xl p-4">
                        <p className="font-semibold text-sm mb-1 flex items-start gap-1.5">
                          <span className="text-primary font-black shrink-0">Q.</span> {faq.q}
                        </p>
                        <p className="text-xs text-muted-foreground pl-5">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
