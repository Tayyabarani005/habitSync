"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { createLog, deleteLog, getLogsByHabit } from "@/services/log.service";
import { getHabits } from "@/services/habit.service";

interface Habit {
  id: string;
  title: string;
}

interface Log {
  id: string;
  habit_id: string;
  completed_date: string;
  status: string;
}

export default function LogsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [logs, setLogs] = useState<Log[]>([]);
  const [selectedHabit, setSelectedHabit] = useState<string>("");
  const [loadingHabits, setLoadingHabits] = useState(true);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const data = await getHabits();
      setHabits(data || []);
      if (data && data.length > 0) {
        setSelectedHabit(data[0].id);
        const logData = await getLogsByHabit(data[0].id);
        setLogs(logData || []);
      }
    } catch (err) {
      console.error("Failed to load habits:", err);
    } finally {
      setLoadingHabits(false);
    }
  };

  const handleSelectHabit = async (habitId: string) => {
    setSelectedHabit(habitId);
    setLoadingLogs(true);
    try {
      const data = await getLogsByHabit(habitId);
      setLogs(data || []);
    } catch (err) {
      console.error("Failed to load logs:", err);
    } finally {
      setLoadingLogs(false);
    }
  };

  const handleCreate = async (data: { habitId: string; completedDate: string; status: "Completed" | "Missed" }) => {
    try {
      await createLog(data);
      setShowForm(false);
      // Reload logs for current habit
      const logData = await getLogsByHabit(data.habitId);
      setLogs(logData || []);
      if (data.habitId !== selectedHabit) {
        setSelectedHabit(data.habitId);
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || err?.message || "Failed to create log");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this log entry?")) return;
    try {
      await deleteLog(id);
      setLogs((prev) => prev.filter((l) => l.id !== id));
    } catch (err: any) {
      alert(err?.response?.data?.message || err?.message || "Failed to delete log");
    }
  };

  const getHabitTitle = (habitId: string) => habits.find((h) => h.id === habitId)?.title || "Unknown";

  return (
    <DashboardLayout>
      <div className="animate-fade-up">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Activity Logs</h1>
          <button
            onClick={() => setShowForm(true)}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold glow-button flex items-center gap-2"
          >
            <span className="text-base">+</span> Add Log
          </button>
        </div>

        {/* Log Create Modal */}
        {showForm && (
          <LogModal
            habits={habits}
            defaultHabitId={selectedHabit}
            onSave={handleCreate}
            onClose={() => setShowForm(false)}
          />
        )}

        {loadingHabits ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-teal-200 border-t-teal-600 rounded-full animate-spin" />
          </div>
        ) : habits.length === 0 ? (
          <div className="text-center py-20 glass-panel rounded-2xl">
            <p className="text-4xl mb-4">📝</p>
            <p className="text-lg font-semibold text-slate-700 mb-2">No habits to log</p>
            <p className="text-sm text-slate-400">Create some habits first, then come back to log your progress.</p>
          </div>
        ) : (
          <>
            {/* Habit Selector Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {habits.map((h) => (
                <button
                  key={h.id}
                  onClick={() => handleSelectHabit(h.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border ${
                    selectedHabit === h.id
                      ? "bg-teal-50 border-teal-200 text-teal-700 shadow-sm"
                      : "bg-white border-slate-200 text-slate-500 hover:border-teal-200 hover:text-teal-600"
                  }`}
                >
                  {h.title}
                </button>
              ))}
            </div>

            {/* Logs Table */}
            <div className="glass-panel rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-teal-100/60">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                  Logs for: <span className="text-teal-700">{getHabitTitle(selectedHabit)}</span>
                </h3>
              </div>

              {loadingLogs ? (
                <div className="flex items-center justify-center py-12">
                  <div className="w-6 h-6 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin" />
                </div>
              ) : logs.length === 0 ? (
                <div className="text-center py-12 text-sm text-slate-400">
                  No logs for this habit yet. Click "Add Log" to record your progress.
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Date</th>
                      <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Status</th>
                      <th className="text-right text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => (
                      <tr key={log.id} className="border-b border-slate-50 hover:bg-teal-50/30 transition-colors">
                        <td className="px-6 py-3.5 text-sm text-slate-700 font-medium">
                          {new Date(log.completed_date).toLocaleDateString("en-US", {
                            weekday: "short",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </td>
                        <td className="px-6 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            log.status === "Completed"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-red-50 text-red-600 border border-red-200"
                          }`}>
                            {log.status === "Completed" ? "✅" : "❌"} {log.status}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <button
                            onClick={() => handleDelete(log.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

/* ─── Log Create Modal ─── */
function LogModal({
  habits,
  defaultHabitId,
  onSave,
  onClose,
}: {
  habits: Habit[];
  defaultHabitId: string;
  onSave: (data: { habitId: string; completedDate: string; status: "Completed" | "Missed" }) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    habitId: defaultHabitId || habits[0]?.id || "",
    completedDate: new Date().toISOString().slice(0, 10),
    status: "Completed" as "Completed" | "Missed",
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.habitId) return;
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl border border-teal-100 w-full max-w-md p-7" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold text-slate-800 mb-5">Add Log Entry</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Habit</label>
            <select className="w-full glass-input px-4 py-2.5 rounded-xl text-sm" value={form.habitId} onChange={(e) => setForm({ ...form, habitId: e.target.value })}>
              {habits.map((h) => <option key={h.id} value={h.id}>{h.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Date</label>
            <input type="date" className="w-full glass-input px-4 py-2.5 rounded-xl text-sm" value={form.completedDate} onChange={(e) => setForm({ ...form, completedDate: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Status</label>
            <div className="flex gap-3">
              <button type="button" onClick={() => setForm({ ...form, status: "Completed" })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.status === "Completed" ? "bg-teal-50 border-teal-300 text-teal-700" : "bg-white border-slate-200 text-slate-500 hover:border-teal-200"}`}>
                ✅ Completed
              </button>
              <button type="button" onClick={() => setForm({ ...form, status: "Missed" })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.status === "Missed" ? "bg-red-50 border-red-300 text-red-700" : "bg-white border-slate-200 text-slate-500 hover:border-red-200"}`}>
                ❌ Missed
              </button>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-semibold glow-button flex items-center justify-center gap-2">
              {saving ? (<><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>) : "Save Log"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
