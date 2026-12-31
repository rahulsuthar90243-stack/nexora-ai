
import { Outlet } from "react-router";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";

function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-900">

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 text-white">
          <Outlet />
        </main>
      </div>

    </div>
  );
}

export default AppLayout;
