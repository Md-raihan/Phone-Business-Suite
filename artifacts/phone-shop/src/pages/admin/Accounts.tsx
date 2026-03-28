import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Edit2, Shield, UserCog } from "lucide-react";
import { useState } from "react";

const MOCK_ACCOUNTS = [
  { id: "ACC-01", name: "Admin User", email: "admin@phonehub.com", role: "Admin", status: "Active", lastLogin: "2026-03-27" },
  { id: "ACC-02", name: "Sarah Lin", email: "sarah@phonehub.com", role: "Staff", status: "Active", lastLogin: "2026-03-27" },
  { id: "ACC-03", name: "Mike Torres", email: "mike@phonehub.com", role: "Staff", status: "Active", lastLogin: "2026-03-26" },
  { id: "ACC-04", name: "Emily Wong", email: "emily@phonehub.com", role: "Viewer", status: "Active", lastLogin: "2026-03-25" },
  { id: "ACC-05", name: "Tom Jackson", email: "tom@phonehub.com", role: "Viewer", status: "Inactive", lastLogin: "2026-02-10" },
];

const roleColors: Record<string, string> = {
  Admin: "bg-violet-100 text-violet-800",
  Staff: "bg-blue-100 text-blue-800",
  Viewer: "bg-slate-100 text-slate-700",
};

export function AdminAccounts() {
  const [search, setSearch] = useState("");
  const filtered = MOCK_ACCOUNTS.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Accounts</h1>
          <p className="text-muted-foreground text-sm">Manage system users and their access roles</p>
        </div>
        <Button className="gap-2 rounded-lg"><Plus className="w-4 h-4" /> Add User</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Administrators", value: MOCK_ACCOUNTS.filter(a => a.role === "Admin").length, icon: Shield, color: "text-violet-600 bg-violet-50" },
          { label: "Staff Members", value: MOCK_ACCOUNTS.filter(a => a.role === "Staff").length, icon: UserCog, color: "text-blue-600 bg-blue-50" },
          { label: "Viewers", value: MOCK_ACCOUNTS.filter(a => a.role === "Viewer").length, icon: UserCog, color: "text-slate-600 bg-slate-50" },
        ].map(stat => (
          <Card key={stat.label} className="shadow-sm border-border/60">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search accounts..."
              className="pl-9 bg-muted/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-y border-border bg-muted/20">
                <tr>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">User</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Role</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Status</th>
                  <th className="text-left px-6 py-3 font-semibold text-muted-foreground">Last Login</th>
                  <th className="text-right px-6 py-3 font-semibold text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(account => (
                  <tr key={account.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {account.name[0]}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{account.name}</div>
                          <div className="text-xs text-muted-foreground">{account.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${roleColors[account.role] || ''} border-none text-xs font-semibold`}>
                        {account.role}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${account.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}`} />
                        <span className="text-sm text-muted-foreground">{account.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{account.lastLogin}</td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 float-right text-muted-foreground hover:text-primary">
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
