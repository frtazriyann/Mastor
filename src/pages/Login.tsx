import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const signIn = useStore((s) => s.signIn);

  const onSignInWithGoogle = async () => {
    setLoading(true);
    try {
      await signIn();
      toast.success("Signed in successfully");
      navigate("/");
    } catch (error) {
      console.error("Google sign in error", error);
      toast.error("Google sign in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-hero p-10 text-primary-foreground">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">Brownbrick</span>
        </div>

        <div className="max-w-md">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Run your tutoring practice with calm.
          </h1>
          <p className="mt-4 text-base text-primary-foreground/85">
            Track students, classes and payments in one clean workspace — built for tutors who'd
            rather teach than wrangle spreadsheets.
          </p>
        </div>

        <div className="text-xs text-primary-foreground/70">© {new Date().getFullYear()} Brownbrick</div>

        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-foreground/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary-foreground/10 blur-3xl" />
      </section>

      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-7 shadow-card">
          <h2 className="text-2xl font-semibold tracking-tight">Welcome back</h2>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your tutor dashboard with Google.</p>

          <div className="mt-6 space-y-4">
            <Button 
              onClick={onSignInWithGoogle}
              disabled={loading}
              className="w-full h-12 bg-white text-black hover:bg-gray-50 border border-gray-300 shadow-sm rounded-lg flex items-center justify-center gap-3 font-medium"
            >
              {loading ? (
                <>
                  Signing in...
                </>
              ) : (
                <>
                  Continue with Google
                </>
              )}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
