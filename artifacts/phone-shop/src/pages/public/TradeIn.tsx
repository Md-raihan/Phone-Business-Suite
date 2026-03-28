import { useState } from "react";
import { useSubmitTradeIn } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Smartphone, CheckCircle, ArrowRight } from "lucide-react";

export function TradeIn() {
  const submitTradeIn = useSubmitTradeIn();
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitTradeIn.mutate({});
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      <div className="bg-slate-900 text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src={`${import.meta.env.BASE_URL}images/trade-in-promo.png`} 
              alt="Trade-in background" 
              className="w-full h-full object-cover"
            />
        </div>
        <div className="container relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">What's your device worth?</h1>
          <p className="text-xl text-slate-300">Answer a few questions to get an estimated trade-in value. Apply it instantly to a new purchase or get paid via bank transfer.</p>
        </div>
      </div>

      <div className="container max-w-2xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-border">
          
          {submitTradeIn.isSuccess ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-display font-bold mb-4">Request Submitted!</h2>
              <p className="text-muted-foreground text-lg mb-8">We're calculating your device's exact value. We've sent a preliminary quote of <strong className="text-foreground">$350.00</strong> to your email, along with instructions on how to ship your device for free.</p>
              <Button onClick={() => window.location.href="/"} size="lg" className="rounded-full">Back to Home</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="flex items-center justify-between mb-8">
                {[1, 2, 3].map(s => (
                  <div key={s} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? 'bg-primary text-white' : 'bg-slate-100 text-muted-foreground'}`}>
                      {s}
                    </div>
                    {s < 3 && <div className={`h-1 w-12 sm:w-32 mx-2 rounded ${step > s ? 'bg-primary' : 'bg-slate-100'}`} />}
                  </div>
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                  <h3 className="text-2xl font-bold mb-6 text-foreground">Tell us about your device</h3>
                  <div className="grid gap-3">
                    <Label>Brand</Label>
                    <Select>
                      <SelectTrigger className="h-12 text-lg"><SelectValue placeholder="Select brand" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apple">Apple</SelectItem>
                        <SelectItem value="samsung">Samsung</SelectItem>
                        <SelectItem value="google">Google</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-3">
                    <Label>Model</Label>
                    <Select>
                      <SelectTrigger className="h-12 text-lg"><SelectValue placeholder="Select model" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ip13">iPhone 13</SelectItem>
                        <SelectItem value="ip13p">iPhone 13 Pro</SelectItem>
                        <SelectItem value="s22">Galaxy S22</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-3">
                    <Label>Storage Capacity</Label>
                    <Select>
                      <SelectTrigger className="h-12 text-lg"><SelectValue placeholder="Select storage" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="64">64 GB</SelectItem>
                        <SelectItem value="128">128 GB</SelectItem>
                        <SelectItem value="256">256 GB</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="button" onClick={() => setStep(2)} className="w-full h-14 text-lg rounded-xl mt-6">
                    Next Step <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-8">
                  <h3 className="text-2xl font-bold mb-6 text-foreground">What is the condition?</h3>
                  
                  <div className="space-y-4">
                    <Label className="text-base font-bold">Does it power on and function normally?</Label>
                    <RadioGroup defaultValue="yes" className="flex gap-4">
                      <div className="flex items-center space-x-2 border p-4 rounded-xl flex-1 cursor-pointer hover:border-primary transition-colors">
                        <RadioGroupItem value="yes" id="p-yes" />
                        <Label htmlFor="p-yes" className="cursor-pointer">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2 border p-4 rounded-xl flex-1 cursor-pointer hover:border-primary transition-colors">
                        <RadioGroupItem value="no" id="p-no" />
                        <Label htmlFor="p-no" className="cursor-pointer">No</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-bold">Screen Condition</Label>
                    <RadioGroup defaultValue="good" className="space-y-3">
                      <div className="flex items-start space-x-3 border p-4 rounded-xl cursor-pointer hover:border-primary transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                        <RadioGroupItem value="flawless" id="s-flawless" className="mt-1" />
                        <Label htmlFor="s-flawless" className="cursor-pointer">
                          <span className="block font-bold mb-1">Flawless</span>
                          <span className="text-muted-foreground font-normal">No scratches, looks brand new.</span>
                        </Label>
                      </div>
                      <div className="flex items-start space-x-3 border p-4 rounded-xl cursor-pointer hover:border-primary transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                        <RadioGroupItem value="good" id="s-good" className="mt-1" />
                        <Label htmlFor="s-good" className="cursor-pointer">
                          <span className="block font-bold mb-1">Good</span>
                          <span className="text-muted-foreground font-normal">Light scratches invisible when screen is on.</span>
                        </Label>
                      </div>
                      <div className="flex items-start space-x-3 border p-4 rounded-xl cursor-pointer hover:border-primary transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                        <RadioGroupItem value="cracked" id="s-cracked" className="mt-1" />
                        <Label htmlFor="s-cracked" className="cursor-pointer">
                          <span className="block font-bold mb-1">Cracked / Damaged</span>
                          <span className="text-muted-foreground font-normal">Cracks, chips, or dead pixels.</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="w-1/3 h-14 text-lg rounded-xl">Back</Button>
                    <Button type="button" onClick={() => setStep(3)} className="w-2/3 h-14 text-lg rounded-xl">Next Step</Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                  <h3 className="text-2xl font-bold mb-2 text-foreground">Where should we send your quote?</h3>
                  <p className="text-muted-foreground mb-6">Enter your contact details to receive your official trade-in estimate.</p>
                  
                  <div className="grid gap-3">
                    <Label>Full Name</Label>
                    <Input required placeholder="John Doe" className="h-12 bg-slate-50" />
                  </div>
                  <div className="grid gap-3">
                    <Label>Email Address</Label>
                    <Input type="email" required placeholder="john@example.com" className="h-12 bg-slate-50" />
                  </div>
                  <div className="grid gap-3">
                    <Label>Phone Number (Optional)</Label>
                    <Input type="tel" placeholder="(555) 000-0000" className="h-12 bg-slate-50" />
                  </div>
                  
                  <div className="flex gap-4 pt-6">
                    <Button type="button" variant="outline" onClick={() => setStep(2)} className="w-1/3 h-14 text-lg rounded-xl">Back</Button>
                    <Button type="submit" disabled={submitTradeIn.isPending} className="w-2/3 h-14 text-lg rounded-xl shadow-lg shadow-primary/25">
                      {submitTradeIn.isPending ? "Submitting..." : "Get My Quote"}
                    </Button>
                  </div>
                </div>
              )}
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
