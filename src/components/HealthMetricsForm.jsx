// frontend/src/components/HealthMetricsForm.jsx
import React, { useState } from "react";
import axios from "axios";

const HealthMetricsForm = ({ userId }) => {
  const [form, setForm] = useState({
    sleepHours: "",
    waterIntake: "",
    exerciseMinutes: "",
    mood: "neutral",
    stressLevel: 5,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/health-metrics", {
        ...form,
        userId,
      });
      alert("Health metric saved successfully!");
      setForm({
        sleepHours: "",
        waterIntake: "",
        exerciseMinutes: "",
        mood: "neutral",
        stressLevel: 5,
      });
    } catch (err) {
      alert("Error saving metric: " + err.message);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Log Health Metrics</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="number"
          name="sleepHours"
          placeholder="Sleep Hours"
          value={form.sleepHours}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="number"
          name="waterIntake"
          placeholder="Water Intake (liters)"
          value={form.waterIntake}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="number"
          name="exerciseMinutes"
          placeholder="Exercise Minutes"
          value={form.exerciseMinutes}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />

        <select
          name="mood"
          value={form.mood}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        >
          <option value="happy">Happy</option>
          <option value="neutral">Neutral</option>
          <option value="sad">Sad</option>
          <option value="stressed">Stressed</option>
        </select>

        <label className="block">Stress Level: {form.stressLevel}</label>
        <input
          type="range"
          name="stressLevel"
          min="1"
          max="10"
          value={form.stressLevel}
          onChange={handleChange}
          className="w-full"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default HealthMetricsForm;
