import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { Save, Building2, Bell, Shield, CreditCard } from "lucide-react";

export function AdminSettings() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [newOrderAlerts, setNewOrderAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your store configuration and preferences</p>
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
            <div className="space-y-2">
              <Label>Business Name</Label>
              <Input defaultValue="PhoneHub" className="bg-muted/30" />
            </div>
            <div className="space-y-2">
              <Label>Business Email</Label>
              <Input defaultValue="support@phonehub.com" className="bg-muted/30" />
            </div>
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input defaultValue="(555) 123-4567" className="bg-muted/30" />
            </div>
            <div className="space-y-2">
              <Label>Tax ID / EIN</Label>
              <Input defaultValue="12-3456789" className="bg-muted/30" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Business Address</Label>
              <Input defaultValue="123 Tech Street, San Francisco, CA 94105" className="bg-muted/30" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Bell className="w-4 h-4 text-muted-foreground" /> Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { id: "email", label: "Email Notifications", desc: "Receive all notifications via email", state: emailNotif, setState: setEmailNotif },
            { id: "lowstock", label: "Low Stock Alerts", desc: "Alert when product inventory falls below 10 units", state: lowStockAlerts, setState: setLowStockAlerts },
            { id: "neworder", label: "New Order Alerts", desc: "Notify when a new order is placed", state: newOrderAlerts, setState: setNewOrderAlerts },
          ].map(setting => (
            <div key={setting.id} className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-sm text-foreground">{setting.label}</p>
                <p className="text-xs text-muted-foreground">{setting.desc}</p>
              </div>
              <Switch checked={setting.state} onCheckedChange={setting.setState} />
            </div>
          ))}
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
          <div className="space-y-2">
            <Label>Current Password</Label>
            <Input type="password" placeholder="••••••••" className="bg-muted/30 max-w-sm" />
          </div>
          <div className="space-y-2">
            <Label>New Password</Label>
            <Input type="password" placeholder="••••••••" className="bg-muted/30 max-w-sm" />
          </div>
          <Button variant="outline" size="sm">Update Password</Button>
        </CardContent>
      </Card>

      {/* Payment */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-muted-foreground" /> Payment Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Currency</Label>
              <Input defaultValue="USD ($)" className="bg-muted/30" />
            </div>
            <div className="space-y-2">
              <Label>Tax Rate (%)</Label>
              <Input defaultValue="8.0" type="number" className="bg-muted/30" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="gap-2 min-w-32 shadow-sm">
          <Save className="w-4 h-4" />
          {saved ? "Saved!" : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
