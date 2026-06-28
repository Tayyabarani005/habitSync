"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  createHabit,
  deleteHabit,
  getHabits,
  updateHabit,
} from "@/services/habit.service";

interface Habit {
  id: string;
  title: string;
  description: string;
  category: string;
  frequency: string;
  created_at: string;
}

const CATEGORIES = ["Health", "Fitness", "Work", "Learning", "Mindfulness", "Finance", "Social", "Other"];
const FREQUENCIES = ["Daily", "Weekly", "Monthly"];

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const loadHabits = async () => {
    try {
      const data = await getHabits();
      setHabits(data || []);
    } catch (err) {
      console.error("Failed to load habits:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const handleCreate = async (data: any) => {
    await createHabit(data);
    setShowForm(false);
    await loadHabits();
  };

  const handleUpdate = async (id: string, data: any) => {
    await updateHabit(id, data);
    setEditingHabit(null);
    await loadHabits();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this habit?")) return;
    await deleteHabit(id);
    await loadHabits();
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-up">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-800">My Habits</h1>
          <button
            onClick={() => { setShowForm(true); setEditingHabit(null); }}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold glow-button flex items-center gap-2"
          >
            <span className="text-base">+</span> New Habit
          </button>
        </div>

        {/* Create / Edit Modal */}
        {(showForm || editingHabit) && (
          <HabitModal
            habit={editingHabit}
            onSave={(data) =>
              editingHabit ? handleUpdate(editingHabit.id, data) : handleCreate(data)
            }
            onClose={() => { setShowForm(false); setEditingHabit(null); }}
          />
        )}

        {/* Habits Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-teal-200 border-t-teal-600 rounded-full animate-spin" />
          </div>
        ) : habits.length === 0 ? (
          <div className="text-center py-20 glass-panel rounded-2xl">
            <p className="text-4xl mb-4">🎯</p>
            <p className="text-lg font-semibold text-slate-700 mb-2">No habits yet</p>
            <p className="text-sm text-slate-400">Click "New Habit" to create your first habit and start tracking!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {habits.map((habit) => (
              <div key={habit.id} className="glass-panel rounded-2xl p-6 flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-800 truncate">{habit.title}</h3>
                    {habit.description && (
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{habit.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-teal-50 text-teal-700 border border-teal-100">
                    {habit.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-sky-50 text-sky-700 border border-sky-100">
                    {habit.frequency}
                  </span>
                </div>

                <div className="mt-auto flex gap-2">
                  <button
                    onClick={() => setEditingHabit(habit)}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-100 hover:bg-teal-100 transition-all"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(habit.id)}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold text-red-600 bg-red-50 border border-red-100 hover:bg-red-100 transition-all"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

/* ─── Habit Create / Edit Modal ─── */
function HabitModal({
  habit,
  onSave,
  onClose,
}: {
  habit: Habit | null;
  onSave: (data: any) => Promise<void>;
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    title: habit?.title || "",
    description: habit?.description || "",
    category: habit?.category || CATEGORIES[0],
    frequency: habit?.frequency || FREQUENCIES[0],
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.title.trim().length < 2) { setError("Title must be at least 2 characters"); return; }
    try {
      setSaving(true);
      setError(null);
      await onSave(form);
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || "Failed to save habit");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl border border-teal-100 w-full max-w-md p-7" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold text-slate-800 mb-5">{habit ? "Edit Habit" : "Create New Habit"}</h2>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Title</label>
            <input className="w-full glass-input px-4 py-2.5 rounded-xl text-sm" placeholder="e.g. Morning Run" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Description (optional)</label>
            <textarea className="w-full glass-input px-4 py-2.5 rounded-xl text-sm resize-none" rows={2} placeholder="What does this habit involve?" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Category</label>
              <select className="w-full glass-input px-4 py-2.5 rounded-xl text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Frequency</label>
              <select className="w-full glass-input px-4 py-2.5 rounded-xl text-sm" value={form.frequency} onChange={(e) => setForm({ ...form, frequency: e.target.value })}>
                {FREQUENCIES.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-semibold glow-button flex items-center justify-center gap-2">
              {saving ? (<><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>) : habit ? "Update Habit" : "Create Habit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}