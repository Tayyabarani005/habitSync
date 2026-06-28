"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

export default function Navbar() {
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 w-full h-16 px-6 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-teal-100/60">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold text-slate-700">
          Welcome back, <span className="text-teal-600">{user?.name || "User"}</span>
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-red-500 border border-slate-200 rounded-xl hover:border-red-200 hover:bg-red-50/50 transition-all"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}