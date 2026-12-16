
import { NavLink } from "react-router-dom";
import { usePage } from "@inertiajs/react";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  BookOpen,
  X,
  Building2,
  Layers,
  ClipboardList,
} from "lucide-react";

interface DepartmentAdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SharedProps {
  [key: string]: unknown;
  department?: {
    id: number;
    name: string;
    code: string;
  };
}

const navigation = [
  { name: "Dashboard", path: "/department-admin", icon: LayoutDashboard },
  { name: "Students", path: "/department-admin/students", icon: GraduationCap },
  { name: "Faculty", path: "/department-admin/faculty", icon: Users },
  { name: "Courses", path: "/department-admin/courses", icon: BookOpen },
  { name: "Course Offerings", path: "/department-admin/course-offerings", icon: Layers },
  { name: "Course Assignments", path: "/department-admin/course-assignments", icon: ClipboardList },
  { name: "Academic Overview", path: "/department-admin/academic-overview", icon: Building2 },
];

export default function DepartmentAdminSidebar({
  isOpen,
  onClose,
}: DepartmentAdminSidebarProps) {
  const { department } = usePage<SharedProps>().props;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-purple-800 text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h2 className="text-lg font-semibold">Department Portal</h2>
            <p className="mt-1 text-xs text-purple-200">Administration Panel</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-md p-1 text-purple-100 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="border-b border-white/10 px-6 py-4">
          <p className="text-xs text-blue-200">Assigned Department</p>
          <p className="mt-1 text-sm font-medium">
            {department?.name ?? "No department assigned"}
          </p>
          {department?.code && (
            <p className="mt-1 text-xs text-purple-200">
              {department.code}
            </p>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/department-admin"}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white text-purple-800"
                      : "text-blue-100 hover:bg-white/10"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 px-6 py-4">
          <p className="text-xs text-blue-200">University Portal</p>
          <p className="mt-1 text-xs text-blue-100">
            Department Administration
          </p>
        </div>
      </aside>
    </>
  );
}
