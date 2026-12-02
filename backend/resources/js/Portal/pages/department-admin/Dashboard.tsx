import {
  GraduationCap,
  Users,
  BookOpen,
  ClipboardCheck,
  ArrowUpRight,
} from "lucide-react";

const statistics = [
  {
    title: "Total Students",
    value: "1,248",
    icon: GraduationCap,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Faculty Members",
    value: "42",
    icon: Users,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Department Courses",
    value: "36",
    icon: BookOpen,
    color: "bg-violet-50 text-violet-700",
  },
  {
    title: "Pending Tasks",
    value: "08",
    icon: ClipboardCheck,
    color: "bg-amber-50 text-amber-700",
  },
];

const tasks = [
  {
    title: "Review course assignments",
    category: "Academic",
    date: "Nov 29, 2026",
    status: "Pending",
  },
  {
    title: "Verify faculty information",
    category: "Faculty",
    date: "Nov 28, 2026",
    status: "In Progress",
  },
  {
    title: "Review student records",
    category: "Students",
    date: "Nov 27, 2026",
    status: "Completed",
  },
];

export default function DepartmentAdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">
          Department Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Computer Science & Engineering
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-800">
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-lg p-3 ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Recent Tasks</h2>
            <span className="text-sm text-slate-500">Department activity</span>
          </div>

          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.title}
                className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {task.category} · {task.date}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                    task.status === "Completed"
                      ? "bg-emerald-50 text-emerald-700"
                      : task.status === "In Progress"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-800">Quick Access</h2>

          <div className="mt-4 space-y-2">
            {[
              { label: "Manage Students", path: "/department-admin/students" },
              { label: "Manage Faculty", path: "/department-admin/faculty" },
              { label: "Manage Courses", path: "/department-admin/courses" },
              {
                label: "Course Assignments",
                path: "/department-admin/course-assignments",
              },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-3 text-sm text-slate-700 transition-colors hover:bg-slate-50"
              >
                {item.label}
                <ArrowUpRight size={16} className="text-slate-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}