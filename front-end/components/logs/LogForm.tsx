"use client";

import { useState } from "react";

interface Props {
  habits: { id: string; title: string }[];
  onCreate: (data: any) => void;
}

export default function LogForm({ habits, onCreate }: Props) {
  const [form, setForm] = useState({
    habitId: habits?.[0]?.id || "",
    completedDate: new Date().toISOString().slice(0, 10),
    status: "Completed",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    if (!form.habitId) {
      setError("Please select a habit");
      return;
    }

    try {
      setLoading(true);
      await onCreate(form);
      setError(null);
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || "Failed to create log");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Add Log</h2>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      <select
        value={form.habitId}
        onChange={(e) => setForm({ ...form, habitId: e.target.value })}
        className="w-full border p-2 mb-3 rounded"
      >
        <option value="">Select Habit</option>
        {habits.map((h) => (
          <option key={h.id} value={h.id}>
            {h.title}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={form.completedDate}
        onChange={(e) => setForm({ ...form, completedDate: e.target.value })}
        className="w-full border p-2 mb-3 rounded"
      />

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value as any })}
        className="w-full border p-2 mb-3 rounded"
      >
        <option value="Completed">Completed</option>
        <option value="Missed">Missed</option>
      </select>

      <button onClick={handleCreate} className="bg-blue-600 text-white px-5 py-2 rounded" disabled={loading}>
        {loading ? "Adding..." : "Add Log"}
      </button>
    </div>
  );
}
