"use client";

import { useState } from "react";

interface Props {
  onCreate: (data: any) => void;
}

export default function HabitForm({
  onCreate,
}: Props) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    frequency: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (form.title.trim().length < 2) {
      setError("Title must be at least 2 characters");
      return false;
    }

    if (form.category.trim().length < 2) {
      setError("Category must be at least 2 characters");
      return false;
    }

    if (form.frequency.trim().length < 2) {
      setError("Frequency must be at least 2 characters");
      return false;
    }

    setError(null);
    return true;
  };

  const handleCreate = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      await onCreate(form);
      setForm({ title: "", description: "", category: "", frequency: "" });
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || "Failed to create habit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Add Habit</h2>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Frequency (Daily / Weekly / Monthly)"
        value={form.frequency}
        onChange={(e) => setForm({ ...form, frequency: e.target.value })}
      />

      <button
        onClick={handleCreate}
        disabled={loading}
        className="bg-blue-600 text-white px-5 py-2 rounded"
      >
        {loading ? "Creating..." : "Create Habit"}
      </button>
    </div>
  );
}