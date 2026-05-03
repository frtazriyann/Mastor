import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useStore, formatINR } from "@/lib/store";
import { Users, TrendingUp, AlertCircle, Wallet } from "lucide-react";

export default function Dashboard() {
  const { students, classes, payments } = useStore();
  const active = students.filter((s) => s.active).length;
  const monthly = payments
    .filter((p) => new Date(p.date).getMonth() === new Date().getMonth())
    .reduce((a, b) => a + b.amount, 0);
  const dues = students.reduce((sum, s) => {
    const paid = payments.filter((p) => p.studentId === s.id).reduce((a, b) => a + b.amount, 0);
    return sum + Math.max(s.fee - paid, 0);
  }, 0);

  const stats = [
    { label: "Total students", value: students.length, sub: `${active} active`, icon: Users, tone: "bg-accent text-accent-foreground" },
    { label: "Monthly earnings", value: formatINR(monthly), sub: "This month", icon: TrendingUp, tone: "bg-success/10 text-success" },
    { label: "Pending dues", value: formatINR(dues), sub: "Across all students", icon: AlertCircle, tone: "bg-warning/10 text-warning" },
    { label: "Payments recorded", value: payments.length, sub: "All time", icon: Wallet, tone: "bg-primary/10 text-primary" },
  ];

  const recentPayments = payments.slice(0, 4);
  const recentClasses = classes.slice(0, 4);
  const findStudent = (id: string) => students.find((s) => s.id === id);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back 👋</h1>
        <p className="mt-1 text-muted-foreground">Here's what's happening across your tutoring practice.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="flex items-start justify-between p-5">
              <div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="mt-2 text-3xl font-semibold tracking-tight">{s.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.sub}</div>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.tone}`}>
                <s.icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="text-base">Recent payments</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {recentPayments.length === 0 && (
              <p className="text-sm text-muted-foreground">No payments yet.</p>
            )}
            {recentPayments.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                <div>
                  <div className="font-medium">{findStudent(p.studentId)?.name ?? "Unknown"}</div>
                  <div className="text-xs text-muted-foreground">{new Date(p.date).toLocaleDateString()}</div>
                </div>
                <div className="font-semibold text-success">{formatINR(p.amount)}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="text-base">Recent classes</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {recentClasses.length === 0 && (
              <p className="text-sm text-muted-foreground">No classes yet.</p>
            )}
            {recentClasses.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                <div>
                  <div className="font-medium">{c.topic}</div>
                  <div className="text-xs text-muted-foreground">
                    {findStudent(c.studentId)?.name} · {new Date(c.date).toLocaleDateString()}
                  </div>
                </div>
                <Badge variant={c.status === "attended" ? "default" : "secondary"}>
                  {c.status === "attended" ? "Attended" : "Missed"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader><CardTitle className="text-base">Dues by student</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {students.map((s) => {
            const paid = payments.filter((p) => p.studentId === s.id).reduce((a, b) => a + b.amount, 0);
            const due = Math.max(s.fee - paid, 0);
            return (
              <div key={s.id} className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.subject} · {formatINR(s.fee)}/mo</div>
                </div>
                <div className={`text-sm font-semibold ${due > 0 ? "text-destructive" : "text-success"}`}>
                  {due > 0 ? `${formatINR(due)} due` : "Settled"}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
