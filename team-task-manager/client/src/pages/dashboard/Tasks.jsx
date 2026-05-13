import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import API from "../../api/axios";

import toast from "react-hot-toast";

const Tasks = () => {
  const [tasks, setTasks] =
    useState([]);

  const [projects, setProjects] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
      assignedTo: "",
      project: "",
    });

  const fetchTasks =
    async () => {
      const { data } =
        await API.get(
          "/tasks"
        );

      setTasks(data);
    };

  const fetchProjects =
    async () => {
      const { data } =
        await API.get(
          "/projects"
        );

      setProjects(data);
    };

  const fetchUsers =
    async () => {
      const { data } =
        await API.get(
          "/users"
        );

      setUsers(data);
    };

  useEffect(() => {
    fetchTasks();

    fetchProjects();

    fetchUsers();
  }, []);

  const createTask =
    async (e) => {
      e.preventDefault();

      try {
        await API.post(
          "/tasks",
          formData
        );

        toast.success(
          "Task Created"
        );

        fetchTasks();

        setFormData({
          title: "",
          description: "",
          priority:
            "medium",
          dueDate: "",
          assignedTo: "",
          project: "",
        });
      } catch (error) {
        toast.error(
          "Task creation failed"
        );
      }
    };

  const updateStatus =
    async (
      id,
      status
    ) => {
      try {
        await API.put(
          `/tasks/${id}`,
          { status }
        );

        toast.success(
          "Task Updated"
        );

        fetchTasks();
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-8">
        Tasks
      </h1>

      <form
        onSubmit={
          createTask
        }
        className="card mb-10"
      >
        <div className="grid md:grid-cols-2 gap-5">
          <input
            type="text"
            placeholder="Task Title"
            className="input"
            value={
              formData.title
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                title:
                  e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Description"
            className="input"
            value={
              formData.description
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                description:
                  e.target.value,
              })
            }
          />

          <select
            className="input"
            value={
              formData.priority
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                priority:
                  e.target.value,
              })
            }
          >
            <option value="low">
              Low
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="high">
              High
            </option>
          </select>

          <input
            type="date"
            className="input"
            value={
              formData.dueDate
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                dueDate:
                  e.target.value,
              })
            }
          />

          <select
            className="input"
            value={
              formData.assignedTo
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                assignedTo:
                  e.target.value,
              })
            }
          >
            <option value="">
              Assign User
            </option>

            {users.map(
              (user) => (
                <option
                  key={
                    user.id
                  }
                  value={
                    user.id
                  }
                >
                  {
                    user.name
                  }
                </option>
              )
            )}
          </select>

          <select
            className="input"
            value={
              formData.project
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                project:
                  e.target.value,
              })
            }
          >
            <option value="">
              Select Project
            </option>

            {projects.map(
              (
                project
              ) => (
                <option
                  key={
                    project.id
                  }
                  value={
                    project.id
                  }
                >
                  {
                    project.title
                  }
                </option>
              )
            )}
          </select>
        </div>

        <button className="btn btn-primary mt-5">
          Create Task
        </button>
      </form>

      <div className="grid md:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="card"
          >
            <div className="flex justify-between">
              <h2 className="text-2xl font-bold">
                {task.title}
              </h2>

              <span className="bg-indigo-600 px-3 py-1 rounded-full text-sm">
                {
                  task.priority
                }
              </span>
            </div>

            <p className="text-slate-400 mt-3">
              {
                task.description
              }
            </p>

            <p className="mt-4">
              Assigned:
              {" "}
              <span className="text-indigo-400">
                {
                  task.assignedUser
                }
              </span>
            </p>

            <p className="mt-2">
              Project:
              {" "}
              <span className="text-indigo-400">
                {
                  task.projectTitle
                }
              </span>
            </p>

            <select
              value={
                task.status
              }
              className="input mt-4"
              onChange={(e) =>
                updateStatus(
                  task.id,
                  e.target
                    .value
                )
              }
            >
              <option value="todo">
                Todo
              </option>

              <option value="in-progress">
                In Progress
              </option>

              <option value="completed">
                Completed
              </option>
            </select>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Tasks;