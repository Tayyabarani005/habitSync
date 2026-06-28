"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { registerUser } from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!form.name.trim()) { setError("Name is required"); return false; }
    if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) { setError("Please enter a valid email"); return false; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return false; }
    if (form.password !== form.confirmPassword) { setError("Passwords do not match"); return false; }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setError(null);
      await registerUser({ name: form.name, email: form.email, password: form.password });
      router.push("/login");
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-100/50 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-teal-600 to-teal-400 flex items-center justify-center font-extrabold text-white text-lg shadow-lg shadow-teal-500/20">H</div>
            <span className="text-xl font-bold tracking-tight text-slate-800">Habit<span className="text-teal-600">Sync</span></span>
          </Link>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-800">Create an account</h2>
          <p className="text-sm text-slate-500 mt-2">Start your habit tracking journey for free</p>
        </div>

        <div className="glass-panel p-8 rounded-2xl">
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2">
              <span>⚠️</span><p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full glass-input px-4 py-3 rounded-xl text-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Email Address</label>
              <input type="email" placeholder="you@example.com" className="w-full glass-input px-4 py-3 rounded-xl text-sm" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Password</label>
              <input type="password" placeholder="••••••••" className="w-full glass-input px-4 py-3 rounded-xl text-sm" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Confirm Password</label>
              <input type="password" placeholder="••••••••" className="w-full glass-input px-4 py-3 rounded-xl text-sm" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3.5 mt-1 rounded-xl text-sm font-semibold glow-button flex items-center justify-center gap-2">
              {loading ? (<><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</>) : "Get Started"}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-xs text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="text-teal-600 font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}