import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Check, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { toast } from "sonner";

export default function Classes() {
  const { classes, students, addClass, setClassStatus, removeClass } = useStore();
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("");
  const [studentId, setStudentId] = useState(students[0]?.id ?? "");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const save = () => {
    if (!topic || !studentId) return toast.error("Topic and student are required");
    addClass({ topic, studentId, date, status: "attended" });
    toast.success("Class logged");
    setOpen(false);
    setTopic("");
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Classes</h1>
          <p className="mt-1 text-muted-foreground">Log sessions and mark attendance.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4" />Add class</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Log a class</DialogTitle></DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="space-y-2"><Label>Topic</Label><Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Quadratic equations" /></div>
              <div className="space-y-2">
                <Label>Student</Label>
                <Select value={studentId} onValueChange={setStudentId}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {students.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>Date</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={save}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <Card className="shadow-card divide-y divide-border">
        {classes.length === 0 && <div className="p-10 text-center text-muted-foreground">No classes logged yet.</div>}
        {classes.map((c) => {
          const student = students.find((s) => s.id === c.studentId);
          return (
            <div key={c.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-medium">{c.topic}</div>
                <div className="text-xs text-muted-foreground">{student?.name ?? "—"} · {new Date(c.date).toLocaleDateString()}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={c.status === "attended" ? "default" : "secondary"}>
                  {c.status === "attended" ? "Attended" : "Missed"}
                </Badge>
                {c.status === "attended" ? (
                  <Button variant="outline" size="sm" onClick={() => setClassStatus(c.id, "missed")}>
                    <X className="h-3.5 w-3.5" />Mark missed
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" onClick={() => setClassStatus(c.id, "attended")}>
                    <Check className="h-3.5 w-3.5" />Mark attended
                  </Button>
                )}
                <Button variant="ghost" size="icon" onClick={() => removeClass(c.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
