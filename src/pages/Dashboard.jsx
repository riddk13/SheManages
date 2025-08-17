import React from "react";
import HealthMetricsForm from "../components/HealthMetricsForm";
import HealthMetricsList from "../components/HealthMetricsList";
// You can import other widgets like charts, tasks, stats, etc.

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-3xl font-bold">Welcome to the Dashboard</h2>

      {/* Section: Health Metrics */}
      <section>
        <h3 className="text-xl font-semibold mb-2">Track Your Health</h3>
        <HealthMetricsForm />
        <HealthMetricsList />
      </section>

      {/* More sections can go here */}
    </div>
  );
};

export default Dashboard;
