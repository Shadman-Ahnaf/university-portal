
import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import FacultySidebar from "./FacultySidebar";
import FacultyTopbar from "./FacultyTopbar";

export default function FacultyLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <FacultySidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1 lg:ml-64">
        <FacultyTopbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="w-full min-w-0 p-4 sm:p-6 lg:p-8">
          <Outlet key={location.pathname} />
        </main>
      </div>
    </div>
  );
}
