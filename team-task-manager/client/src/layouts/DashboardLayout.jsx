import Sidebar from "../components/Sidebar";

const DashboardLayout = ({
  children,
}) => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-8 bg-slate-950 min-h-screen">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;