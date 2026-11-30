
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  X,
  GraduationCap,
  ClipboardList,
} from "lucide-react";
interface AdmissionSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { label: "Dashboard", path: "/admission", icon: LayoutDashboard, end: true },
  { label: "Student Directory", path: "/admission/students", icon: Users },
  { label: "Register Student", path: "/admission/students/add", icon: UserPlus },
  { label: "Admission Records", path: "/admission/records", icon: ClipboardList },
];
export default function AdmissionSidebar({
  isOpen,
  onClose,
}: AdmissionSidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        aria-label="Admission Officer navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#102E46] text-white transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <div>
            <h1 className="text-lg font-semibold">University Portal</h1>
            <p className="text-xs text-slate-300">Admission Office</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#167D8D]">
              <GraduationCap size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold">Admission Officer</p>
              <p className="text-xs text-slate-300">Student Registration</p>
            </div>
          </div>
        </div>

        <nav
          aria-label="Admission navigation"
          className="flex-1 space-y-1 overflow-y-auto px-3 py-5"
        >
          {navigation.map(({ label, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-white ${
                  isActive
                    ? "bg-[#167D8D] font-medium text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={19} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 px-5 py-4">
          <p className="text-xs text-slate-400">
            University Management System
          </p>
        </div>
      </aside>
    </>
  );
}
