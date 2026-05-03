import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { GraduationCap, LayoutDashboard, Users, CalendarDays, Wallet, LogOut, PanelLeft } from "lucide-react";
import { useStore } from "@/lib/store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/students", label: "Students", icon: Users },
  { to: "/classes", label: "Classes", icon: CalendarDays },
  { to: "/payments", label: "Payments", icon: Wallet },
];

export default function AppLayout() {
  const { email, name, photoUrl, signOut } = useStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out error", error);
    }
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={cn(
          "hidden md:flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
          open ? "w-64" : "w-0 overflow-hidden"
        )}
      >
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-hero text-primary-foreground shadow-elevated">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold leading-tight">Brownbrick</div>
            <div className="text-xs text-muted-foreground">Tutor Console</div>
          </div>
        </div>

        <div className="px-3 pt-4">
          <div className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Workspace
          </div>
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                  )
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-sidebar-border p-3">
          <div className="flex items-center justify-between gap-2 rounded-lg px-2 py-2">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={photoUrl} />
                <AvatarFallback>{name.charAt(0) || 'T'}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{name || email || "tutor@brownbrick.com"}</div>
                <div className="text-xs text-muted-foreground">Signed in</div>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSignOut} aria-label="Sign out">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur md:px-6">
          <Button variant="ghost" size="icon" onClick={() => setOpen((v) => !v)} aria-label="Toggle sidebar">
            <PanelLeft className="h-4 w-4" />
          </Button>
          <div className="text-sm font-medium" id="page-title">Dashboard</div>
        </header>
        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
