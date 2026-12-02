
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Bell, Menu, GraduationCap } from "lucide-react";
import AdmissionSidebar from "../components/admission/AdmissionSidebar";
export default function AdmissionLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdmissionSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-gradient-to-r from-blue-50/80 via-white/90 to-indigo-50/80 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#167D8D] lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-base font-semibold text-[#102E46] sm:text-lg">
                Admission Office
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                Student Admission and Registration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              aria-label="Notifications"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#167D8D]"
            >
              <Bell size={20} />
            </button>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-3 sm:pl-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCEEF2] text-[#167D8D]">
                <GraduationCap size={20} />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  Admission Officer
                </p>
                <p className="text-xs text-slate-500">Admissions</p>
              </div>
            </div>
          </div>
        </header>

        <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 bg-white px-5 py-4 text-center text-xs text-slate-500">
          © 2026 University Student Portal. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
