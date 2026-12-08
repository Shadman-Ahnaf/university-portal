
import { Bell, Menu, ShieldCheck, LogOut } from "lucide-react";
import { router } from "@inertiajs/react";

interface AdminTopbarProps {
  onMenuClick: () => void;
}

export default function AdminTopbar({ onMenuClick }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-gradient-to-r from-blue-50/80 via-white/90 to-indigo-50/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#167D8D] lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-base font-semibold text-[#102E46] sm:text-lg">
            Super Administration
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            University Management System
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#167D8D]"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#167D8D]" />
        </button>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-3 sm:pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCEEF2] text-[#167D8D]">
            <ShieldCheck size={20} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Super Administrator
            </p>
            <p className="text-xs text-slate-500">Full System Access</p>
          </div>
          <button
  type="button"
  onClick={() => router.post("/logout")}
  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700"
>
  <LogOut size={17} />
  <span className="hidden sm:inline">Logout</span>
</button>
        </div>
      </div>
    </header>
  );
}
