
import {
  GraduationCap,
  Users,
  BookOpen,
  ClipboardCheck,
  ArrowUpRight,
  Layers3,
  CalendarDays,
  Building2,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { usePage } from "@inertiajs/react";

interface DashboardProps {
  [key: string]: unknown;
  department: {
    id: number;
    name: string;
    code: string;
  } | null;
  statistics: {
    totalStudents: number;
    facultyMembers: number;
    departmentCourses: number;
    pendingOfferings: number;
  };
  recentOfferings: {
    id: number;
    course_code: string;
    course_title: string;
    semester: string;
    status: string;
    created_at: string | null;
  }[];
}

const statStyles = [
  {
    title: "Total Students",
    key: "totalStudents",
    icon: GraduationCap,
    description: "Registered in department",
    iconBg: "bg-sky-100 text-sky-700",
    accent: "from-sky-500 to-blue-600",
  },
  {
    title: "Faculty Members",
    key: "facultyMembers",
    icon: Users,
    description: "Active faculty members",
    iconBg: "bg-emerald-100 text-emerald-700",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "Department Courses",
    key: "departmentCourses",
    icon: BookOpen,
    description: "Active courses available",
    iconBg: "bg-violet-100 text-violet-700",
    accent: "from-violet-500 to-purple-600",
  },
  {
    title: "Pending Offerings",
    key: "pendingOfferings",
    icon: ClipboardCheck,
    description: "Awaiting university review",
    iconBg: "bg-amber-100 text-amber-700",
    accent: "from-amber-500 to-orange-500",
  },
] as const;

function getStatusStyle(status: string) {
  switch (status.toLowerCase()) {
    case "published":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    case "submitted":
      return "bg-amber-50 text-amber-700 ring-amber-600/20";
    case "draft":
      return "bg-slate-100 text-slate-600 ring-slate-500/20";
    default:
      return "bg-blue-50 text-blue-700 ring-blue-600/20";
  }
}

export default function DepartmentAdminDashboard() {
  const { department, statistics, recentOfferings } =
    usePage<DashboardProps>().props;

  return (
    <div className="min-h-screen space-y-7 bg-slate-50/70 pb-8">

      {/* Welcome Banner */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#102E46] via-[#123D55] to-[#087E83] px-6 py-8 text-white shadow-xl shadow-slate-900/10 sm:px-9 sm:py-10">
        <div className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border-[35px] border-white/[0.06]" />
        <div className="absolute -bottom-28 right-1/4 -z-10 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl" />
        <div className="absolute right-10 top-8 hidden opacity-10 md:block">
          <Building2 size={150} strokeWidth={0.8} />
        </div>

        <div className="relative max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100 backdrop-blur-sm">
            <Sparkles size={14} />
            Department Administration Portal
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Welcome to your dashboard
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
            Manage academic activities, monitor department performance, and
            keep track of your department's progress from one place.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <Building2 size={17} className="text-teal-200" />
              <span className="text-sm font-semibold">
                {department?.name ?? "Department"}
              </span>
            </div>

            {department?.code && (
              <span className="rounded-lg bg-teal-400/20 px-3 py-2.5 text-sm font-bold tracking-wider text-teal-100">
                {department.code}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
              Department Overview
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-800">
              At a glance
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Live database statistics
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statStyles.map((item, index) => {
            const Icon = item.icon;
            const value = statistics?.[item.key] ?? 0;

            return (
              <div
                key={item.key}
                style={{ animationDelay: `${index * 100}ms` }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-slate-200/60 animate-[fadeInUp_0.5s_ease-out_both]"
              >
                <div
                  className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${item.accent}`}
                />

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-[#102E46]">
                      {Number(value).toLocaleString()}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${item.iconBg}`}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Recent Offerings */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                  <Layers3 size={19} />
                </div>
                <h2 className="font-bold text-slate-800">
                  Recent Course Offerings
                </h2>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Latest academic course offerings in your department
              </p>
            </div>

            <Link
              to="/department-admin/course-offerings"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-50"
            >
              View all
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recentOfferings?.length ? (
              recentOfferings.map((offering) => (
                <div
                  key={offering.id}
                  className="flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <BookOpen size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800">
                        {offering.course_code}
                      </p>
                      <p className="mt-0.5 truncate text-sm text-slate-500">
                        {offering.course_title}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <CalendarDays size={12} />
                        {offering.semester}
                        {offering.created_at && ` · ${offering.created_at}`}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${getStatusStyle(
                      offering.status
                    )}`}
                  >
                    {offering.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                  <Layers3 size={23} />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No course offerings yet
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Your department's recent offerings will appear here.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Access */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-indigo-50 p-2 text-indigo-700">
              <ArrowUpRight size={19} />
            </div>
            <h2 className="font-bold text-slate-800">Quick Access</h2>
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Navigate to frequently used department tools.
          </p>

          <div className="mt-5 space-y-2.5">
            {[
              {
                label: "Manage Students",
                description: "Student records and profiles",
                path: "/department-admin/students",
                icon: GraduationCap,
                color: "bg-sky-50 text-sky-700",
              },
              {
                label: "Manage Faculty",
                description: "Department faculty directory",
                path: "/department-admin/faculty",
                icon: Users,
                color: "bg-emerald-50 text-emerald-700",
              },
              {
                label: "Manage Courses",
                description: "Department course catalog",
                path: "/department-admin/courses",
                icon: BookOpen,
                color: "bg-violet-50 text-violet-700",
              },
              {
                label: "Course Assignments",
                description: "Faculty and section assignments",
                path: "/department-admin/course-assignments",
                icon: ClipboardCheck,
                color: "bg-amber-50 text-amber-700",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition-all duration-200 hover:border-teal-200 hover:bg-teal-50/40 hover:shadow-sm"
                >
                  <div className={`rounded-lg p-2.5 ${item.color}`}>
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-700 transition-colors group-hover:text-teal-800">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <ChevronRight
                    size={17}
                    className="text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-teal-600"
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl bg-gradient-to-r from-[#102E46] to-[#087E83] p-4 text-white">
            <div className="flex items-center gap-2">
              <Building2 size={17} className="text-teal-200" />
              <span className="text-xs font-semibold text-teal-100">
                Department Portal
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold">
              One place for academic management.
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-200">
              Monitor your department's academic activities and progress.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
