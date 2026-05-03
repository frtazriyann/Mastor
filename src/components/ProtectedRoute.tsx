import { Navigate } from "react-router-dom";
import { useStore } from "@/lib/store";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const authed = useStore((s) => s.authed);
  if (!authed) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
