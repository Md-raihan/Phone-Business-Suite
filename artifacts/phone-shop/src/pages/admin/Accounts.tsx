import { useState } from "react";
import { useAccounts } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, UserCog, Plus, Edit2, Trash2, Shield, X } from "lucide-react";
import { cn } from "@/lib/utils";

const ROLE_COLORS: Record<string, string> = {
  Admin: "bg-violet-100 text-violet-800 border-violet-300",
  Manager: "bg-blue-100 text-blue-800 border-blue-300",
  Staff: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Viewer: "bg-slate-100 text-slate-700 border-slate-300",
};

export function AdminAccounts() {
  const { data: accounts, isLoading } = useAccounts();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filtered = (accounts ?? []).filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.email.toLowerCase().includes(search.toLowerCase()) ||
    a.role.toLowerCase().includes(search.toLowerCase())
  );

  const active = accounts?.filter(a => a.status === "Active").length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Accounts</h1>
          <p className="text-muted-foreground text-sm">Manage staff and admin user accounts</p>
        </div>
        <Button className="gap-2 rounded-xl shadow-sm w-fit" onClick={() => setShowForm(!showForm)}>
          {showForm ? <><X className="w-4 h-4" /> Cancel</> : <><Plus className="w-4 h-4" /> Add User</>}
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: accounts?.length ?? 0, color: "text-blue-600 bg-blue-50" },
          { label: "Active", value: active, color: "text-emerald-600 bg-emerald-50" },
          { label: "Admins", value: accounts?.filter(a => a.role === "Admin").length ?? 0, color: "text-violet-600 bg-violet-50" },
          { label: "Staff", value: accounts?.filter(a => a.role === "Staff").length ?? 0, color: "text-slate-600 bg-slate-50" },
        ].map(s => (
          <Card key={s.label} className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0", s.color)}>
                <UserCog className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-black">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add User Form */}
      {showForm && (
        <Card className="border-blue-200 bg-blue-50/30 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold text-blue-900">Add New User Account</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-semibold">Full Name *</Label>
                <Input placeholder="e.g. Tanim Hossain" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Email *</Label>
                <Input type="email" placeholder="name@phonehub.com.bd" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Phone</Label>
                <Input placeholder="01XXXXXXXXX" className="mt-1.5 bg-white h-10" />
              </div>
              <div>
                <Label className="text-sm font-semibold">Role *</Label>
                <Select>
                  <SelectTrigger className="mt-1.5 bg-white h-10"><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>
                    {["Admin", "Manager", "Staff", "Viewer"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-semibold">Password *</Label>
                <Input type="password" placeholder="Set initial password" className="mt-1.5 bg-white h-10" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <Button className="rounded-xl px-6">Create Account</Button>
              <Button variant="outline" className="rounded-xl" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Accounts Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search users..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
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
                    {["User", "Email", "Phone", "Role", "Status", "Last Login", "Actions"].map(h => (
                      <th key={h} className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(a => (
                    <tr key={a.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                            {a.name.charAt(0)}
                          </div>
                          <p className="font-semibold text-sm">{a.name}</p>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground text-sm">{a.email}</td>
                      <td className="px-5 py-3 text-muted-foreground text-sm">{a.phone}</td>
                      <td className="px-5 py-3">
                        <Badge className={cn("border text-[11px] font-semibold", ROLE_COLORS[a.role])}>
                          {a.role === "Admin" && <Shield className="w-2.5 h-2.5 mr-1" />}
                          {a.role}
                        </Badge>
                      </td>
                      <td className="px-5 py-3">
                        <Badge className={cn("border text-[11px]", a.status === "Active" ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-600 border-slate-200")}>
                          {a.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground text-xs">{a.lastLogin}</td>
                      <td className="px-5 py-3">
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground"><Edit2 className="w-3.5 h-3.5" /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground text-sm">No accounts found.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
