import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import API from "../../api/axios";

import toast from "react-hot-toast";

const Projects = () => {
  const [projects, setProjects] =
    useState([]);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
    });

  const fetchProjects =
    async () => {
      try {
        const { data } =
          await API.get(
            "/projects"
          );

        setProjects(data);
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    fetchProjects();
  }, []);

  const createProject =
    async (e) => {
      e.preventDefault();

      try {
        await API.post(
          "/projects",
          formData
        );

        toast.success(
          "Project Created"
        );

        setFormData({
          title: "",
          description: "",
        });

        fetchProjects();
      } catch (error) {
        toast.error(
          error.response.data.message
        );
      }
    };

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-8">
        Projects
      </h1>

      <form
        onSubmit={
          createProject
        }
        className="card mb-10"
      >
        <div className="grid md:grid-cols-2 gap-5">
          <input
            type="text"
            placeholder="Project Title"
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
        </div>

        <button className="btn btn-primary mt-5">
          Create Project
        </button>
      </form>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map(
          (project) => (
            <div
              key={project.id}
              className="card"
            >
              <h2 className="text-2xl font-bold">
                {project.title}
              </h2>

              <p className="text-slate-400 mt-3">
                {
                  project.description
                }
              </p>

              <p className="mt-4 text-indigo-400">
                By:
                {" "}
                {
                  project.createdBy
                }
              </p>
            </div>
          )
        )}
      </div>
    </DashboardLayout>
  );
};

export default Projects;