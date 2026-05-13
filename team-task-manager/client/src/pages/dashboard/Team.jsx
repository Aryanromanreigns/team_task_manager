import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import API from "../../api/axios";

const Team = () => {
  const [users, setUsers] =
    useState([]);

  useEffect(() => {
    const fetchUsers =
      async () => {
        const { data } =
          await API.get(
            "/users"
          );

        setUsers(data);
      };

    fetchUsers();
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-8">
        Team
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="card"
          >
            <h2 className="text-2xl font-bold">
              {user.name}
            </h2>

            <p className="text-slate-400 mt-2">
              {user.email}
            </p>

            <span className="inline-block mt-4 bg-indigo-600 px-4 py-2 rounded-full text-sm">
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Team;