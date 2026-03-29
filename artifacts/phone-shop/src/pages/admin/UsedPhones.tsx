import { useState } from "react";
import { useIntakeDevices } from "@/hooks/use-mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Plus, ChevronDown, Smartphone, Clock, CheckCircle2, Tag, X } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  "Pending Inspection": "bg-amber-100 text-amber-800 border-amber-300",
  "Inspected": "bg-blue-100 text-blue-800 border-blue-300",
  "Listed": "bg-emerald-100 text-emerald-800 border-emerald-300",
  "Sold": "bg-slate-100 text-slate-700 border-slate-300",
};

const GRADE_COLORS: Record<string, string> = {
  A: "bg-emerald-100 text-emerald-700 border-emerald-200",
  B: "bg-blue-100 text-blue-700 border-blue-200",
  C: "bg-amber-100 text-amber-700 border-amber-200",
};

const BRANDS = ["Apple", "Samsung", "Xiaomi", "Realme", "OPPO", "Vivo", "OnePlus", "Other"];

export function AdminUsedPhones() {
  const { data: devices, isLoading } = useIntakeDevices();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const filtered = (devices ?? []).filter(d =>
    (statusFilter === "all" || d.status === statusFilter) &&
    (d.model.toLowerCase().includes(search.toLowerCase()) ||
     d.brand.toLowerCase().includes(search.toLowerCase()) ||
     d.sellerName.toLowerCase().includes(search.toLowerCase()))
  );

  const stats = [
    { label: "Total Intake", value: devices?.length ?? 0, icon: Smartphone, color: "text-blue-600 bg-blue-50" },
    { label: "Pending Inspection", value: devices?.filter(d => d.status === "Pending Inspection").length ?? 0, icon: Clock, color: "text-amber-600 bg-amber-50" },
    { label: "Listed for Sale", value: devices?.filter(d => d.status === "Listed").length ?? 0, icon: Tag, color: "text-emerald-600 bg-emerald-50" },
    { label: "Sold", value: devices?.filter(d => d.status === "Sold").length ?? 0, icon: CheckCircle2, color: "text-slate-600 bg-slate-100" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Used Phone Intake</h1>
          <p className="text-muted-foreground text-sm">Manage trade-in & purchase intake from customers</p>
        </div>
        <Button className="gap-2 rounded-xl shadow-sm w-fit" onClick={() => setShowForm(!showForm)}>
          {showForm ? <><X className="w-4 h-4" /> Cancel</> : <><Plus className="w-4 h-4" /> New Intake</>}
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", s.color)}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-black">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Intake Form */}
      {showForm && (
        <Card className="border-blue-200 bg-blue-50/30 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold text-blue-900">New Device Intake Form</CardTitle>
            <p className="text-xs text-muted-foreground">Record a customer's device for trade-in or purchase</p>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm font-semibold">Seller Name *</Label>
                <Input placeholder="Customer full name" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Seller Phone *</Label>
                <Input placeholder="01XXXXXXXXX" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Brand *</Label>
                <Select>
                  <SelectTrigger className="mt-1.5 bg-white h-10"><SelectValue placeholder="Select brand" /></SelectTrigger>
                  <SelectContent>{BRANDS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-semibold">Model Name *</Label>
                <Input placeholder="e.g. Galaxy S22 Ultra" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Storage</Label>
                <Select>
                  <SelectTrigger className="mt-1.5 bg-white h-10"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {["64GB", "128GB", "256GB", "512GB", "1TB"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-semibold">IMEI (last 4 masked)</Label>
                <Input placeholder="35XXXXXXXXX****" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Purchase Price (৳) *</Label>
                <Input type="number" placeholder="0" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Estimated Sale Price (৳)</Label>
                <Input type="number" placeholder="0" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Initial Grade</Label>
                <Select>
                  <SelectTrigger className="mt-1.5 bg-white h-10"><SelectValue placeholder="Assign grade" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">Grade A — Excellent</SelectItem>
                    <SelectItem value="B">Grade B — Good</SelectItem>
                    <SelectItem value="C">Grade C — Fair</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <Label className="text-sm font-semibold">Condition Notes</Label>
                <Textarea placeholder="Note visible damage, battery condition, functional issues..." className="mt-1.5 bg-white resize-none" rows={2} />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <Button className="rounded-xl px-6">Save Intake Record</Button>
              <Button variant="outline" className="rounded-xl" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Intake Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by model, brand or seller..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="sm:w-52 bg-muted/30"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Pending Inspection">Pending Inspection</SelectItem>
                <SelectItem value="Inspected">Inspected</SelectItem>
                <SelectItem value="Listed">Listed</SelectItem>
                <SelectItem value="Sold">Sold</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y border-border bg-muted/20">
                    {["ID", "Date", "Seller", "Device", "Storage", "IMEI", "Buy Price", "Sale Price", "Grade", "Status"].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(d => (
                    <tr key={d.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 font-semibold text-primary text-xs">{d.id}</td>
                      <td className="px-4 py-3 text-muted-foreground text-xs">{d.date}</td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-sm">{d.sellerName}</p>
                          <p className="text-xs text-muted-foreground">{d.sellerPhone}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-sm">{d.brand} {d.model}</td>
                      <td className="px-4 py-3 text-muted-foreground text-sm">{d.storage}</td>
                      <td className="px-4 py-3 text-xs font-mono text-muted-foreground">{d.imei}</td>
                      <td className="px-4 py-3 font-bold text-sm">৳{d.purchasePrice.toLocaleString("en-BD")}</td>
                      <td className="px-4 py-3 font-bold text-sm">{d.salePrice ? "৳" + d.salePrice.toLocaleString("en-BD") : "—"}</td>
                      <td className="px-4 py-3">
                        {d.grade ? (
                          <Badge className={cn("border text-[11px]", GRADE_COLORS[d.grade])}>Grade {d.grade}</Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">Pending</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge className={cn("border text-[11px] font-semibold whitespace-nowrap", STATUS_COLORS[d.status])}>{d.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground text-sm">No intake records found.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
