import { create } from "zustand";
import { persist } from "zustand/middleware";
import { auth, signOut as firebaseSignOut, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, type User } from './firebase';

export type Student = {
  id: string;
  name: string;
  phone: string;
  subject: string;
  fee: number;
  active: boolean;
};

export type ClassSession = {
  id: string;
  topic: string;
  studentId: string;
  date: string;
  status: "attended" | "missed";
};

export type Payment = {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  note?: string;
};

type State = {
  authed: boolean;
  email: string;
  name: string;
  photoUrl: string;
  students: Student[];
  classes: ClassSession[];
  payments: Payment[];
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  addStudent: (s: Omit<Student, "id">) => void;
  updateStudent: (id: string, s: Partial<Student>) => void;
  removeStudent: (id: string) => void;
  addClass: (c: Omit<ClassSession, "id">) => void;
  setClassStatus: (id: string, status: ClassSession["status"]) => void;
  removeClass: (id: string) => void;
  addPayment: (p: Omit<Payment, "id">) => void;
  removePayment: (id: string) => void;
};

const uid = () => Math.random().toString(36).slice(2, 10);
const today = () => new Date().toISOString().slice(0, 10);

export const useStore = create<State>()(
  persist(
    (set) => ({
      authed: false,
      email: "",
      name: "",
      photoUrl: "",
      students: [
        { id: "s1", name: "Aarav Sharma", phone: "+91 98765 43210", subject: "Mathematics", fee: 3500, active: true },
        { id: "s2", name: "Diya Patel", phone: "+91 91234 56789", subject: "Physics", fee: 4000, active: true },
        { id: "s3", name: "Rohan Mehta", phone: "+91 99887 76655", subject: "Chemistry", fee: 3000, active: false },
      ],
      classes: [
        { id: "c1", topic: "Quadratic Equations", studentId: "s1", date: today(), status: "attended" },
        { id: "c2", topic: "Newton's Laws", studentId: "s2", date: today(), status: "attended" },
      ],
      payments: [
        { id: "p1", studentId: "s1", amount: 3500, date: today(), note: "October fee" },
      ],
      signIn: async () => {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        // Listener will update state
      },
      signOut: async () => {
        await firebaseSignOut(auth);
      },
      addStudent: (s) => set((st) => ({ students: [...st.students, { ...s, id: uid() }] })),
      updateStudent: (id, s) =>
        set((st) => ({ students: st.students.map((x) => (x.id === id ? { ...x, ...s } : x)) })),
      removeStudent: (id) => set((st) => ({ students: st.students.filter((x) => x.id !== id) })),
      addClass: (c) => set((st) => ({ classes: [{ ...c, id: uid() }, ...st.classes] })),
      setClassStatus: (id, status) =>
        set((st) => ({ classes: st.classes.map((c) => (c.id === id ? { ...c, status } : c)) })),
      removeClass: (id) => set((st) => ({ classes: st.classes.filter((c) => c.id !== id) })),
      addPayment: (p) => set((st) => ({ payments: [{ ...p, id: uid() }, ...st.payments] })),
      removePayment: (id) => set((st) => ({ payments: st.payments.filter((p) => p.id !== id) })),
    }),
    { name: "brownbrick-store" }
  )
);

// Sync store auth state with Firebase
onAuthStateChanged(auth, (user: User | null) => {
  useStore.setState({
    authed: !!user,
    email: user?.email || "",
    name: user?.displayName || "",
    photoUrl: user?.photoURL || "",
  });
});

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;
