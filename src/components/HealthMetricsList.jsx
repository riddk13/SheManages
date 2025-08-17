// frontend/src/components/HealthMetricsList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const HealthMetricsList = ({ userId }) => {
  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/health-metrics/${userId}`
        );
        setMetrics(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMetrics();
  }, [userId]);

  return (
    <div className="p-4 max-w-2xl mx-auto bg-white shadow rounded mt-6">
      <h2 className="text-xl font-bold mb-4">Your Health Logs</h2>
      <ul>
        {metrics.map((m) => (
          <li key={m._id} className="border-b p-2">
            <p><b>Date:</b> {new Date(m.date).toLocaleDateString()}</p>
            <p><b>Sleep:</b> {m.sleepHours} hrs</p>
            <p><b>Water:</b> {m.waterIntake} L</p>
            <p><b>Exercise:</b> {m.exerciseMinutes} mins</p>
            <p><b>Mood:</b> {m.mood}</p>
            <p><b>Stress:</b> {m.stressLevel}/10</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HealthMetricsList;
