import { Outlet } from "react-router-dom";
import { useState } from "react";
import DepartmentAdminSidebar from "./DepartmentAdminSidebar";
import DepartmentAdminTopbar from "./DepartmentAdminTopbar";

export default function DepartmentAdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <DepartmentAdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DepartmentAdminTopbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}