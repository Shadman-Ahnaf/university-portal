
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Users,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

const overview = [
  {
    label: "Assigned Courses",
    value: "3",
    description: "Current semester",
    icon: BookOpen,
  },
  {
    label: "Total Students",
    value: "96",
    description: "Across assigned courses",
    icon: Users,
  },
  {
    label: "Pending Results",
    value: "2",
    description: "Awaiting submission",
    icon: ClipboardCheck,
  },
];

const courses = [
  {
    code: "CSE 221",
    name: "Data Structures",
    section: "A",
    students: 35,
  },
  {
    code: "CSE 231",
    name: "Database Management Systems",
    section: "B",
    students: 32,
  },
  {
    code: "CSE 311",
    name: "Operating Systems",
    section: "A",
    students: 29,
  },
];

export default function FacultyDashboard() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-w-0 space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">
        Faculty Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {overview.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {item.label}
                </p>
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-700">
                  <Icon size={20} />
                </div>
              </div>

              <p className="mt-4 text-2xl font-bold text-slate-800">
                {item.value}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-800">My Assigned Courses</h2>

          <button
            type="button"
            onClick={() => navigate("/faculty/courses")}
            className="text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            View All
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {courses.map((course) => (
            <div
              key={course.code}
              className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-semibold text-slate-800">
                  {course.code} - {course.name}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Section {course.section} · {course.students} Students
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate("/faculty/courses")}
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900"
              >
                View Course
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
