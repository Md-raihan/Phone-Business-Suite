import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Save, Building2, Bell, Shield, CreditCard, Smartphone, CheckCircle2 } from "lucide-react";

export function AdminSettings() {
  const [saved, setSaved] = useState(false);
  const [emailNotif, setEmailNotif] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [newOrderAlerts, setNewOrderAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [autoGrade, setAutoGrade] = useState(false);
  const [currency] = useState("BDT");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground text-sm">Manage your store configuration and preferences</p>
        </div>
        <Button onClick={handleSave} className="gap-2 rounded-xl shadow-sm">
          {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
        </Button>
      </div>

      {/* Business Info */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Building2 className="w-4 h-4 text-muted-foreground" /> Business Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-semibold">Business Name *</Label>
              <Input defaultValue="PhoneHub" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-sm font-semibold">Trade License No.</Label>
              <Input defaultValue="RJSC-2023-00142" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-sm font-semibold">Primary Phone *</Label>
              <Input defaultValue="01700-000000" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-sm font-semibold">Secondary Phone</Label>
              <Input defaultValue="01800-000000" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-sm font-semibold">WhatsApp Number</Label>
              <Input defaultValue="+8801700000000" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-sm font-semibold">Email Address</Label>
              <Input type="email" defaultValue="support@phonehub.com.bd" className="mt-1.5 h-10" />
            </div>
          </div>
          <div>
            <Label className="text-sm font-semibold">Shop Address *</Label>
            <Textarea defaultValue="Shop #12, Level 3, Bashundhara City, Panthapath, Dhaka 1205, Bangladesh" className="mt-1.5 resize-none" rows={2} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-semibold">Business Hours</Label>
              <Input defaultValue="Sat–Thu: 9:00 AM – 9:00 PM" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-sm font-semibold">Weekend Hours</Label>
              <Input defaultValue="Friday: 2:00 PM – 9:00 PM" className="mt-1.5 h-10" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Store Configuration */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-muted-foreground" /> Store Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-semibold">Currency</Label>
              <div className="flex items-center gap-2 mt-1.5">
                <Input value="BDT — Bangladeshi Taka (৳)" readOnly className="h-10 bg-muted/30" />
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 border shrink-0">Active</Badge>
              </div>
            </div>
            <div>
              <Label className="text-sm font-semibold">Low Stock Threshold</Label>
              <Input type="number" defaultValue={8} min={1} className="mt-1.5 h-10" />
              <p className="text-xs text-muted-foreground mt-1">Alert when stock falls below this number</p>
            </div>
            <div>
              <Label className="text-sm font-semibold">Default Warranty (Used Phones)</Label>
              <Select defaultValue="6months">
                <SelectTrigger className="mt-1.5 h-10"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="12months">12 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-semibold">Return Policy Window</Label>
              <Select defaultValue="7days">
                <SelectTrigger className="mt-1.5 h-10"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="3days">3 Days</SelectItem>
                  <SelectItem value="7days">7 Days</SelectItem>
                  <SelectItem value="14days">14 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Separator />
          <div className="flex items-center justify-between py-1">
            <div>
              <p className="text-sm font-semibold">Auto-Grade Assignment</p>
              <p className="text-xs text-muted-foreground">Automatically suggest a grade based on inspection score</p>
            </div>
            <Switch checked={autoGrade} onCheckedChange={setAutoGrade} />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Bell className="w-4 h-4 text-muted-foreground" /> Notification Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Email Notifications", desc: "Receive order and alert emails", value: emailNotif, set: setEmailNotif },
            { label: "Low Stock Alerts", desc: "Notify when items fall below threshold", value: lowStockAlerts, set: setLowStockAlerts },
            { label: "New Order Alerts", desc: "Instant notification on new orders", value: newOrderAlerts, set: setNewOrderAlerts },
            { label: "SMS Alerts", desc: "Send SMS for critical alerts", value: smsAlerts, set: setSmsAlerts },
            { label: "WhatsApp Notifications", desc: "Send WhatsApp messages for order updates", value: whatsappAlerts, set: setWhatsappAlerts },
          ].map(n => (
            <div key={n.label} className="flex items-center justify-between py-1">
              <div>
                <p className="text-sm font-semibold">{n.label}</p>
                <p className="text-xs text-muted-foreground">{n.desc}</p>
              </div>
              <Switch checked={n.value} onCheckedChange={n.set} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-muted-foreground" /> Accepted Payment Methods
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { name: "bKash", desc: "01XXXXXXXXX", active: true },
              { name: "Nagad", desc: "01XXXXXXXXX", active: true },
              { name: "Rocket (DBBL)", desc: "01XXXXXXXXX", active: true },
              { name: "Bank Transfer", desc: "Dutch-Bangla Bank — AC: 12345678", active: true },
              { name: "Cash on Delivery", desc: "Dhaka & outskirts only", active: true },
              { name: "Credit/Debit Card", desc: "Coming soon", active: false },
            ].map(pm => (
              <div key={pm.name} className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/20">
                <div>
                  <p className="font-semibold text-sm">{pm.name}</p>
                  <p className="text-xs text-muted-foreground">{pm.desc}</p>
                </div>
                <Badge className={pm.active ? "bg-emerald-100 text-emerald-700 border-emerald-200 border text-[11px]" : "bg-slate-100 text-slate-500 border-slate-200 border text-[11px]"}>
                  {pm.active ? "Enabled" : "Disabled"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Shield className="w-4 h-4 text-muted-foreground" /> Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-semibold">Current Password</Label>
              <Input type="password" placeholder="••••••••" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-sm font-semibold">New Password</Label>
              <Input type="password" placeholder="••••••••" className="mt-1.5 h-10" />
            </div>
          </div>
          <Button variant="outline" className="rounded-xl">Change Password</Button>
        </CardContent>
      </Card>

      <div className="flex gap-3 pb-4">
        <Button onClick={handleSave} className="rounded-xl px-8 shadow-sm">
          {saved ? <><CheckCircle2 className="w-4 h-4 mr-2" /> All Changes Saved!</> : <><Save className="w-4 h-4 mr-2" /> Save All Settings</>}
        </Button>
      </div>
    </div>
  );
}
