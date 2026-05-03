import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { useStore, formatINR } from "@/lib/store";
import { toast } from "sonner";

export default function Payments() {
  const { payments, students, addPayment, removePayment } = useStore();
  const [open, setOpen] = useState(false);
  const [studentId, setStudentId] = useState(students[0]?.id ?? "");
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const save = () => {
    if (!studentId || amount <= 0) return toast.error("Pick a student and amount");
    addPayment({ studentId, amount, note, date });
    toast.success("Payment recorded");
    setOpen(false);
    setAmount(0); setNote("");
  };

  const dueFor = (sid: string) => {
    const s = students.find((x) => x.id === sid);
    if (!s) return 0;
    const paid = payments.filter((p) => p.studentId === sid).reduce((a, b) => a + b.amount, 0);
    return Math.max(s.fee - paid, 0);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Payments</h1>
          <p className="mt-1 text-muted-foreground">Record fees and track dues.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4" />Record payment</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Record a payment</DialogTitle></DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="space-y-2">
                <Label>Student</Label>
                <Select value={studentId} onValueChange={setStudentId}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {students.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2"><Label>Amount (₹)</Label><Input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} /></div>
                <div className="space-y-2"><Label>Date</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
              </div>
              <div className="space-y-2"><Label>Note</Label><Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="October fee" /></div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={save}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Payment history</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {payments.length === 0 && <p className="text-sm text-muted-foreground">No payments yet.</p>}
            {payments.map((p) => {
              const s = students.find((x) => x.id === p.studentId);
              return (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                  <div>
                    <div className="font-medium">{s?.name ?? "Unknown"}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(p.date).toLocaleDateString()}{p.note ? ` · ${p.note}` : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-success">{formatINR(p.amount)}</span>
                    <Button variant="ghost" size="icon" onClick={() => removePayment(p.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="text-base">Outstanding dues</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {students.map((s) => {
              const due = dueFor(s.id);
              return (
                <div key={s.id} className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                  <div className="font-medium">{s.name}</div>
                  <div className={`text-sm font-semibold ${due > 0 ? "text-destructive" : "text-success"}`}>
                    {due > 0 ? formatINR(due) : "—"}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
