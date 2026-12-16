import { Bell, Menu, Building2, LogOut } from "lucide-react";
import { router, usePage } from "@inertiajs/react";

interface DepartmentAdminTopbarProps {
  onMenuClick: () => void;
}

interface SharedProps {
  [key: string]: unknown;
  department?: {
    id: number;
    name: string;
    code: string;
  };
}

export default function DepartmentAdminTopbar({
  onMenuClick,
}: DepartmentAdminTopbarProps) {
  const { department } = usePage<SharedProps>().props;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-base font-semibold text-slate-800 sm:text-lg">
            {department?.name ?? "Department Administration"}
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            {department?.code
              ? `${department.code} Department · University Management System`
              : "University Management System"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-purple-600" />
        </button>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-3 sm:pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 text-slate-800">
            <Building2 size={20} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Department Admin
            </p>
            <p className="text-xs text-slate-500">
              {department?.code
                ? `${department.code} Access`
                : "Department Access"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.post("/logout")}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <LogOut size={17} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
