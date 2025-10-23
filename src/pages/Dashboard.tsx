import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import DashboardMain from "../components/dashboard";

export default function Dashboard() {
  return (
    <div className="flex bg-[#0d0d0d] text-white max-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col max-h-screen overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <DashboardMain />
        </div>
      </div>
    </div>
  );
}
