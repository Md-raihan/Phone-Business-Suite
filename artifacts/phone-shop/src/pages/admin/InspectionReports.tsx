import { useState } from "react";
import { useInspectionReports } from "@/hooks/use-mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Search, ClipboardList, CheckCircle2, AlertCircle, Clock, Battery, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  Completed: "bg-emerald-100 text-emerald-800 border-emerald-300",
  "In Progress": "bg-blue-100 text-blue-800 border-blue-300",
  Pending: "bg-amber-100 text-amber-800 border-amber-300",
};
const GRADE_COLORS: Record<string, string> = {
  A: "bg-emerald-100 text-emerald-700 border-emerald-200",
  B: "bg-blue-100 text-blue-700 border-blue-200",
  C: "bg-amber-100 text-amber-700 border-amber-200",
};

export function AdminInspectionReports() {
  const { data: reports, isLoading } = useInspectionReports();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = (reports ?? []).filter(r =>
    (statusFilter === "all" || r.status === statusFilter) &&
    (r.deviceName.toLowerCase().includes(search.toLowerCase()) ||
     r.inspector.toLowerCase().includes(search.toLowerCase()) ||
     r.id.toLowerCase().includes(search.toLowerCase()))
  );

  const completed = reports?.filter(r => r.status === "Completed") ?? [];
  const avgBattery = completed.length > 0 ? Math.round(completed.reduce((s, r) => s + r.batteryHealth, 0) / completed.length) : 0;
  const avgPass = completed.length > 0 ? Math.round(completed.reduce((s, r) => s + r.passCount, 0) / completed.length) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Inspection Reports</h1>
        <p className="text-muted-foreground text-sm">60-point device inspection results and grading</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Reports", value: reports?.length ?? 0, icon: ClipboardList, color: "text-blue-600 bg-blue-50" },
          { label: "Completed", value: completed.length, icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
          { label: "In Progress / Pending", value: (reports?.length ?? 0) - completed.length, icon: Clock, color: "text-amber-600 bg-amber-50" },
          { label: "Avg Battery Health", value: avgBattery + "%", icon: Battery, color: "text-violet-600 bg-violet-50" },
        ].map(s => (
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

      {/* Average Pass Rate */}
      {completed.length > 0 && (
        <Card className="border-emerald-200 bg-emerald-50/30 shadow-sm">
          <CardContent className="p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <p className="font-bold text-sm text-emerald-900 mb-1">Average Inspection Pass Rate</p>
              <p className="text-xs text-emerald-700 mb-2">{avgPass} / 50 checks passing on average across {completed.length} completed inspections</p>
              <Progress value={(avgPass / 50) * 100} className="h-3 w-full max-w-sm" />
            </div>
            <div className="text-3xl font-black text-emerald-700">{Math.round((avgPass / 50) * 100)}%</div>
          </CardContent>
        </Card>
      )}

      {/* Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by device, inspector or ID..." className="pl-9 bg-muted/30" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-2">
              {["all", "Completed", "In Progress", "Pending"].map(s => (
                <Button
                  key={s}
                  size="sm"
                  variant={statusFilter === s ? "default" : "outline"}
                  className="rounded-xl text-xs h-9"
                  onClick={() => setStatusFilter(s)}
                >
                  {s === "all" ? "All" : s}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-muted rounded animate-pulse" />)}</div>
          ) : (
            <div>
              {filtered.map(r => (
                <div key={r.id} className="border-b border-border last:border-0">
                  <button
                    onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                    className="w-full text-left px-5 py-4 hover:bg-muted/20 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-sm">{r.deviceName}</p>
                          <Badge className={cn("border text-[11px]", GRADE_COLORS[r.grade])}>Grade {r.grade}</Badge>
                          <Badge className={cn("border text-[11px]", STATUS_COLORS[r.status])}>{r.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {r.id} · {r.date} · Inspector: {r.inspector}
                        </p>
                      </div>
                      {r.status === "Completed" && (
                        <div className="flex items-center gap-4 text-xs shrink-0">
                          <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                            <CheckCircle2 className="w-3 h-3" /> {r.passCount} Pass
                          </span>
                          {r.noteCount > 0 && (
                            <span className="flex items-center gap-1 text-amber-600 font-semibold">
                              <AlertCircle className="w-3 h-3" /> {r.noteCount} Notes
                            </span>
                          )}
                          <span className="text-muted-foreground">Battery: <strong>{r.batteryHealth}%</strong></span>
                        </div>
                      )}
                      <ChevronDown className={cn("w-4 h-4 text-muted-foreground shrink-0 transition-transform", expanded === r.id && "rotate-180")} />
                    </div>
                  </button>
                  {expanded === r.id && (
                    <div className="bg-muted/20 border-t border-border px-6 py-4 space-y-3">
                      {r.status === "Completed" ? (
                        <>
                          <div className="grid sm:grid-cols-3 gap-4">
                            {[
                              { label: "Pass", value: r.passCount, color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                              { label: "Notes", value: r.noteCount, color: "text-amber-700 bg-amber-50 border-amber-200" },
                              { label: "Fail", value: r.failCount, color: "text-red-700 bg-red-50 border-red-200" },
                            ].map(s => (
                              <div key={s.label} className={cn("rounded-xl border p-4 text-center", s.color)}>
                                <p className="text-3xl font-black">{s.value}</p>
                                <p className="text-xs font-semibold mt-1">{s.label}</p>
                              </div>
                            ))}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted-foreground mb-1.5">Pass Rate</p>
                            <Progress value={(r.passCount / 50) * 100} className="h-2" />
                            <p className="text-xs text-muted-foreground mt-1">{r.passCount}/50 checks passed ({Math.round((r.passCount / 50) * 100)}%)</p>
                          </div>
                          <div className="bg-white rounded-xl border border-slate-200 p-4">
                            <p className="text-xs font-semibold mb-1">Inspector Notes</p>
                            <p className="text-sm text-muted-foreground">{r.notes}</p>
                          </div>
                        </>
                      ) : (
                        <p className="text-sm text-muted-foreground">{r.notes}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground text-sm">No inspection reports found.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
