"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { loginUser } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const validate = () => {
    if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setError(null);
      const data = await loginUser(form);

      if (data?.token) {
        setAuth(data.token, data.user ?? null);
        if (typeof window !== "undefined") {
          if (remember) {
            localStorage.setItem("token", data.token);
            try { localStorage.setItem("user", JSON.stringify(data.user ?? {})); } catch {}
          } else {
            sessionStorage.setItem("token", data.token);
            try { sessionStorage.setItem("user", JSON.stringify(data.user ?? {})); } catch {}
          }
        }
        router.push("/dashboard");
      } else {
        setError("Invalid response from server");
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-100/50 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-teal-600 to-teal-400 flex items-center justify-center font-extrabold text-white text-lg shadow-lg shadow-teal-500/20">H</div>
            <span className="text-xl font-bold tracking-tight text-slate-800">Habit<span className="text-teal-600">Sync</span></span>
          </Link>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-800">Welcome back</h2>
          <p className="text-sm text-slate-500 mt-2">Sign in to continue tracking your habits</p>
        </div>

        <div className="glass-panel p-8 rounded-2xl">
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2">
              <span>⚠️</span><p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Email Address</label>
              <input type="email" placeholder="you@example.com" className="w-full glass-input px-4 py-3 rounded-xl text-sm" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} placeholder="••••••••" className="w-full glass-input px-4 py-3 rounded-xl text-sm pr-14" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400 hover:text-teal-600 transition-colors">
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-500 select-none cursor-pointer">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded accent-teal-600" />
              Remember me
            </label>
            <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl text-sm font-semibold glow-button flex items-center justify-center gap-2">
              {loading ? (<><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>) : "Sign In"}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-xs text-slate-400">
          Don't have an account?{" "}
          <Link href="/register" className="text-teal-600 font-semibold hover:underline">Register for free</Link>
        </p>
      </div>
    </div>
  );
}