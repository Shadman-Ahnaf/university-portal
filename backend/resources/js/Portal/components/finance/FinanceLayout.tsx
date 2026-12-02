
import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import FinanceSidebar from "./FinanceSidebar";
import FinanceTopbar from "./FinanceTopbar";

export default function FinanceLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <FinanceSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1 lg:ml-64">
       <FinanceTopbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main id="main-content" className="w-full min-w-0 p-4 sm:p-6 lg:p-8">
  <Outlet key={location.pathname} />
</main>
      </div>
    </div>
  );
}
