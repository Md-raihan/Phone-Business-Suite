import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardList, CheckCircle, XCircle, Clock, Plus, Eye } from "lucide-react";

const MOCK_REPORTS = [
  {
    id: "INS-001", device: "iPhone 13 Pro", serialNo: "F7TKG2XN00VH", inspector: "Mike Torres",
    date: "2026-03-20", grade: "A", status: "Completed",
    checks: { screen: true, battery: true, camera: true, speakers: true, charging: true, buttons: true }
  },
  {
    id: "INS-002", device: "Samsung Galaxy S22", serialNo: "R3CR90WFPEM", inspector: "Sarah Lin",
    date: "2026-03-21", grade: "B", status: "Completed",
    checks: { screen: true, battery: true, camera: false, speakers: true, charging: true, buttons: true }
  },
  {
    id: "INS-003", device: "iPhone 12", serialNo: "DMPXC3DXNK", inspector: "Mike Torres",
    date: "2026-03-22", grade: "B", status: "Completed",
    checks: { screen: true, battery: false, camera: true, speakers: true, charging: true, buttons: true }
  },
  {
    id: "INS-004", device: "Google Pixel 7", serialNo: "NZ8HG33P001", inspector: "Pending",
    date: "2026-03-27", grade: "—", status: "Pending",
    checks: { screen: false, battery: false, camera: false, speakers: false, charging: false, buttons: false }
  },
];

const gradeColors: Record<string, string> = {
  A: "bg-emerald-100 text-emerald-800",
  B: "bg-blue-100 text-blue-800",
  C: "bg-amber-100 text-amber-800",
  "—": "bg-slate-100 text-slate-500",
};

const statusColors: Record<string, string> = {
  Completed: "bg-green-100 text-green-800",
  Pending: "bg-yellow-100 text-yellow-800",
  "In Progress": "bg-blue-100 text-blue-800",
};

export function AdminInspectionReports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inspection Reports</h1>
          <p className="text-muted-foreground text-sm">Device inspection records and condition grading</p>
        </div>
        <Button className="gap-2 rounded-lg">
          <Plus className="w-4 h-4" /> New Inspection
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Inspected", value: MOCK_REPORTS.length, icon: ClipboardList, color: "text-blue-600 bg-blue-50" },
          { label: "Passed", value: MOCK_REPORTS.filter(r => r.grade !== "—").length, icon: CheckCircle, color: "text-emerald-600 bg-emerald-50" },
          { label: "Pending", value: MOCK_REPORTS.filter(r => r.status === "Pending").length, icon: Clock, color: "text-amber-600 bg-amber-50" },
          { label: "Failed Checks", value: 2, icon: XCircle, color: "text-red-600 bg-red-50" },
        ].map(stat => (
          <Card key={stat.label} className="shadow-sm border-border/60">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground leading-tight">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        {MOCK_REPORTS.map(report => (
          <Card key={report.id} className="shadow-sm border-border/60">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-lg">{report.device}</h3>
                    <Badge className={`${gradeColors[report.grade] || ''} border-none text-xs font-bold`}>
                      Grade {report.grade}
                    </Badge>
                    <Badge className={`${statusColors[report.status] || ''} border-none text-xs`}>
                      {report.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground flex flex-wrap gap-4">
                    <span>Report: <span className="text-primary font-medium">{report.id}</span></span>
                    <span>S/N: {report.serialNo}</span>
                    <span>Inspector: {report.inspector}</span>
                    <span>Date: {report.date}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-1.5 shrink-0">
                  <Eye className="w-3.5 h-3.5" /> View Full Report
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {Object.entries(report.checks).map(([check, passed]) => (
                  <div
                    key={check}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                      passed ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
                    }`}
                  >
                    {passed ? (
                      <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    )}
                    <span className="capitalize font-medium text-xs">{check}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
