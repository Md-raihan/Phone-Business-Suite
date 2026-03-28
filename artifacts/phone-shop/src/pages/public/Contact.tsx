import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">Have questions about a device, trade-in, or wholesale inquiry? Our team is ready to help.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: "Phone", value: "(555) 123-4567", sub: "Mon-Fri, 9am - 6pm PST" },
                  { icon: Mail, label: "Email", value: "support@phonehub.com", sub: "We reply within 24 hours" },
                  { icon: MapPin, label: "Address", value: "123 Tech Street", sub: "San Francisco, CA 94105" },
                  { icon: Clock, label: "Hours", value: "Mon-Sat: 9am - 7pm", sub: "Sunday: 11am - 5pm" },
                ].map(item => (
                  <div key={item.label} className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{item.label}</div>
                      <div className="text-foreground">{item.value}</div>
                      <div className="text-sm text-muted-foreground">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                <Button className="mt-6 rounded-full" onClick={() => setSubmitted(false)}>Send Another</Button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
                <h2 className="text-2xl font-bold">Send a Message</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input required placeholder="John" className="h-11 bg-slate-50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name</Label>
                    <Input required placeholder="Doe" className="h-11 bg-slate-50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" required placeholder="john@example.com" className="h-11 bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input required placeholder="What is this about?" className="h-11 bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label>Message</Label>
                  <Textarea required placeholder="Tell us more..." className="min-h-32 bg-slate-50 resize-none" />
                </div>
                <Button type="submit" size="lg" className="w-full h-12 rounded-xl shadow-lg shadow-primary/20">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
