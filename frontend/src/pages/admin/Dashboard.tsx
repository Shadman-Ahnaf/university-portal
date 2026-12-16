import type { PageProps } from "@inertiajs/core";
import {
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  Plus,
  FileCheck,
  ArrowUpRight,
  Clock,
  CalendarDays,
  Wallet,
  MoreHorizontal,
} from "lucide-react";
import { usePage } from "@inertiajs/react";
import { useNavigate } from "react-router-dom";
interface DashboardStats {
  totalStudents: number;
  facultyMembers: number;
  activeCourses: number;
  departments: number;
}

interface RecentStudent {
  name: string;
  id: string;
  department: string;
  date: string;
  status: string;
}
interface DashboardProps extends PageProps {
  statistics: DashboardStats;
  recentStudents: RecentStudent[];
}

const quickActions = [
  { title: "Create Course", icon: Plus },
  { title: "Publish Results", icon: FileCheck },
];

function StatCard({
  title,
  value,
  change,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className="rounded-lg bg-[#167D8D]/10 p-2.5 text-[#167D8D]">
          <Icon size={20} aria-hidden="true" />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#102E46]">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-500">{change}</p>
    </div>
  );
}

function SectionHeading({
  title,
  action,
}: {
  title: string;
  action?: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold text-[#102E46]">{title}</h2>
      {action && (
        <button
          type="button"
          className="rounded text-sm font-medium text-[#167D8D] hover:text-[#102E46] focus:outline-none focus:ring-2 focus:ring-[#167D8D]"
        >
          {action}
        </button>
      )}
    </div>
  );
}

export default function Dashboard() {
  const { statistics, recentStudents } =
    usePage<DashboardProps>().props;
  const navigate = useNavigate();
  const statisticsData = [
    {
      title: "Total Students",
      value: statistics.totalStudents.toLocaleString(),
      change: "Registered students",
      icon: Users,
    },
    {
      title: "Faculty Members",
      value: statistics.facultyMembers.toLocaleString(),
      change: "Registered faculty",
      icon: GraduationCap,
    },
    {
      title: "Active Courses",
      value: statistics.activeCourses.toLocaleString(),
      change: "Currently active",
      icon: BookOpen,
    },
    {
      title: "Departments",
      value: statistics.departments.toLocaleString(),
      change: "All departments",
      icon: Building2,
    },
  ];

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#102E46]">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            University overview and administration
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
          <CalendarDays size={17} />
          <span>Academic Overview</span>
        </div>
      </div>

      {/* Statistics */}
      <section aria-label="University statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statisticsData.map((item) => (
            <StatCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <SectionHeading title="Quick Actions" />

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {quickActions.map(({ title, icon: Icon }) => (
            <button
  key={title}
  type="button"
  onClick={() => {
    if (title === "Create Course") {
      navigate("/admin/courses/add");
    } else if (title === "Publish Results") {
      navigate("/admin/results");
    }
  }}
  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-[#167D8D] hover:bg-[#167D8D]/5 focus:outline-none focus:ring-2 focus:ring-[#167D8D]"
>
              <div className="rounded-lg bg-[#102E46] p-2.5 text-white">
                <Icon size={19} aria-hidden="true" />
              </div>

              <span className="text-sm font-semibold text-slate-700">
                {title}
              </span>

              <ArrowUpRight
                size={16}
                className="ml-auto shrink-0 text-slate-400"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Registration and payment overview */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* Registration */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeading title="Course Registration" action="Manage" />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-lg font-semibold text-[#102E46]">
                Course Registration
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Registration information
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              <Clock size={14} />
              Overview
            </span>
          </div>

          <div className="mt-5 rounded-lg bg-slate-50 p-3">
            <p className="text-sm text-slate-500">
              Course registration information will appear here when connected
              to the registration module.
            </p>
          </div>
        </div>

        {/* Payments */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeading title="Payment Overview" action="View Payments" />

          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#167D8D]/10 p-3 text-[#167D8D]">
              <Wallet size={22} />
            </div>

            <div>
              <p className="text-xs text-slate-500">Payment Management</p>
              <p className="text-lg font-bold text-[#102E46]">
                Finance Overview
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-lg bg-slate-50 p-3">
            <p className="text-sm text-slate-500">
              Payment and invoice statistics will appear here when connected
              to the finance module.
            </p>
          </div>
        </div>
      </section>

      {/* Recent admissions */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 p-5">
          <SectionHeading title="Recent Admissions" />

          <button
            type="button"
            aria-label="More admission options"
            className="mb-4 rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#167D8D]"
          >
            <MoreHorizontal size={20} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">
                  Student
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Student ID
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Department
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Admission Date
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recentStudents.length > 0 ? (
                recentStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
                      {student.name}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {student.id}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {student.department}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {student.date}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          student.status?.toLowerCase() === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {student.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-sm text-slate-500"
                  >
                    No student admissions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
