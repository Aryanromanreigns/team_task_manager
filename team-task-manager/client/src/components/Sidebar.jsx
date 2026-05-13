import {
  FaHome,
  FaTasks,
  FaFolder,
  FaUsers,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-slate-900 p-5">
      <h1 className="text-3xl font-bold text-indigo-500 mb-10">
        TaskFlow
      </h1>

      <div className="space-y-4">
        <Link
          to="/"
          className="block p-4 rounded-xl hover:bg-slate-800"
        >
          <div className="flex items-center gap-3">
            <FaHome />
            Dashboard
          </div>
        </Link>

        <Link
          to="/projects"
          className="block p-4 rounded-xl hover:bg-slate-800"
        >
          <div className="flex items-center gap-3">
            <FaFolder />
            Projects
          </div>
        </Link>

        <Link
          to="/tasks"
          className="block p-4 rounded-xl hover:bg-slate-800"
        >
          <div className="flex items-center gap-3">
            <FaTasks />
            Tasks
          </div>
        </Link>

        <Link
          to="/team"
          className="block p-4 rounded-xl hover:bg-slate-800"
        >
          <div className="flex items-center gap-3">
            <FaUsers />
            Team
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;