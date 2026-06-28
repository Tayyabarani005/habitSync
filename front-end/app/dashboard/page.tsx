"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { getStats } from "@/services/stats.service";
import { createLog } from "@/services/log.service";

interface HabitStat {
  id: string;
  title: string;
  category: string;
  frequency: string;
  currentStreak: number;
  longestStreak: number;
  completedToday: boolean;
}

interface WeekDay {
  date: string;
  completed: number;
  total: number;
}

interface DashboardStats {
  totalHabits: number;
  completedToday: number;
  adherenceRate: number;
  currentStreak: number;
  categories: { category: string; count: number }[];
  weeklyActivity: WeekDay[];
  habits: HabitStat[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to load stats:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleQuickLog = async (habitId: string) => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      await createLog({ habitId, completedDate: today, status: "Completed" });
      await loadStats();
    } catch (err: any) {
      console.error("Quick log error:", err);
    }
  };

  const dayLabel = (dateStr: string) => {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { weekday: "short" });
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-up">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h1>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-teal-200 border-t-teal-600 rounded-full animate-spin" />
          </div>
        ) : !stats ? (
          <p className="text-slate-400 text-center py-20">Could not load dashboard. Make sure the backend is running.</p>
        ) : (
          <>
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              <StatCard label="Total Habits" value={stats.totalHabits} icon="" color="teal" />
              <StatCard label="Completed Today" value={`${stats.completedToday}/${stats.totalHabits}`} icon="" color="green" />
              <StatCard label="Adherence Rate" value={`${stats.adherenceRate}%`} icon="" color="blue" />
              <StatCard label="Best Streak" value={`${stats.currentStreak} days`} icon="" color="orange" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Weekly Activity */}
              <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Weekly Activity</h3>
                <div className="flex items-end gap-3 h-40">
                  {stats.weeklyActivity.map((day) => {
                    const pct = day.total > 0 ? Math.round((day.completed / day.total) * 100) : 0;
                    return (
                      <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                        <span className="text-xs font-semibold text-slate-600">{pct}%</span>
                        <div className="w-full bg-teal-50 rounded-lg overflow-hidden flex-1 flex flex-col justify-end">
                          <div
                            className="bg-gradient-to-t from-teal-500 to-teal-400 rounded-lg transition-all duration-500"
                            style={{ height: `${Math.max(pct, 4)}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium">{dayLabel(day.date)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Categories</h3>
                {stats.categories.length === 0 ? (
                  <p className="text-sm text-slate-400">No habits yet</p>
                ) : (
                  <div className="space-y-4">
                    {stats.categories.map((cat) => {
                      const pct = stats.totalHabits > 0 ? Math.round((cat.count / stats.totalHabits) * 100) : 0;
                      return (
                        <div key={cat.category}>
                          <div className="flex justify-between mb-1.5">
                            <span className="text-sm font-medium text-slate-700">{cat.category}</span>
                            <span className="text-xs text-slate-400">{cat.count} habit{cat.count !== 1 ? "s" : ""}</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-teal-500 h-full rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Log Today */}
            <div className="glass-panel rounded-2xl p-6 mt-6">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Today's Habits — Quick Check-in</h3>
              {stats.habits.length === 0 ? (
                <p className="text-sm text-slate-400">Create your first habit to start tracking!</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {stats.habits.map((h) => (
                    <div
                      key={h.id}
                      className={`flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${
                        h.completedToday
                          ? "bg-teal-50 border-teal-200 opacity-80"
                          : "bg-white border-slate-200 hover:border-teal-300 hover:shadow-sm"
                      }`}
                      onClick={() => !h.completedToday && handleQuickLog(h.id)}
                    >
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${
                        h.completedToday
                          ? "bg-teal-500 border-teal-500 text-white"
                          : "border-slate-300 hover:border-teal-400"
                      }`}>
                        {h.completedToday && <span className="text-xs">✓</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${h.completedToday ? "text-teal-700 line-through" : "text-slate-700"}`}>
                          {h.title}
                        </p>
                        <p className="text-[10px] text-slate-400">{h.category} · {h.frequency}</p>
                      </div>
                      {h.currentStreak > 0 && (
                        <span className="text-xs font-bold text-orange-500 flex items-center gap-0.5">
                          🔥 {h.currentStreak}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

function StatCard({ label, value, icon, color }: { label: string; value: string | number; icon: string; color: string }) {
  const bgMap: Record<string, string> = {
    teal: "bg-teal-50 border-teal-100",
    green: "bg-emerald-50 border-emerald-100",
    blue: "bg-sky-50 border-sky-100",
    orange: "bg-orange-50 border-orange-100",
  };

  return (
    <div className={`p-5 rounded-2xl border ${bgMap[color] || bgMap.teal}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <p className="text-3xl font-extrabold text-slate-800">{value}</p>
    </div>
  );
}