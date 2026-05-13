import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import API from "../../api/axios";

const Dashboard = () => {
  const [stats, setStats] =
    useState({
      total: 0,
      completed: 0,
      progress: 0,
      overdue: 0,
    });

  useEffect(() => {
    const fetchStats =
      async () => {
        try {
          const { data } =
            await API.get(
              "/tasks"
            );

          const completed =
            data.filter(
              (task) =>
                task.status ===
                "completed"
            ).length;

          const progress =
            data.filter(
              (task) =>
                task.status ===
                "in-progress"
            ).length;

          const overdue =
            data.filter(
              (task) =>
                new Date(
                  task.due_date
                ) < new Date() &&
                task.status !==
                  "completed"
            ).length;

          setStats({
            total: data.length,
            completed,
            progress,
            overdue,
          });
        } catch (error) {
          console.log(error);
        }
      };

    fetchStats();
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-10">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="card">
          <h2>Total Tasks</h2>

          <p className="text-4xl font-bold mt-3">
            {stats.total}
          </p>
        </div>

        <div className="card">
          <h2>Completed</h2>

          <p className="text-4xl font-bold mt-3">
            {stats.completed}
          </p>
        </div>

        <div className="card">
          <h2>In Progress</h2>

          <p className="text-4xl font-bold mt-3">
            {stats.progress}
          </p>
        </div>

        <div className="card">
          <h2>Overdue</h2>

          <p className="text-4xl font-bold mt-3">
            {stats.overdue}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;