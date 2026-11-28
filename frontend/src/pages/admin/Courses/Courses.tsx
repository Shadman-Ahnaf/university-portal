
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Plus, Search, Pencil, Trash2 } from "lucide-react";

type Course = {
  id: string;
  courseCode: string;
  title: string;
  department: string;
  creditHours: number;
  description: string;
  status: "Active" | "Inactive";
};

const demoCourses: Course[] = [
  { id: "CRS-001", courseCode: "CSE 1101", title: "Introduction to Computer Science", department: "Computer Science and Engineering", creditHours: 3, description: "", status: "Active" },
  { id: "CRS-002", courseCode: "CSE 1102", title: "Structured Programming", department: "Computer Science and Engineering", creditHours: 3, description: "", status: "Active" },
  { id: "CRS-003", courseCode: "EEE 1201", title: "Basic Electrical Engineering", department: "Electrical and Electronic Engineering", creditHours: 3, description: "", status: "Active" },
  { id: "CRS-004", courseCode: "MAT 1101", title: "Differential Calculus", department: "Computer Science and Engineering", creditHours: 3, description: "", status: "Active" },
  { id: "CRS-005", courseCode: "ENG 1101", title: "English Language", department: "Department of English", creditHours: 2, description: "", status: "Active" },
];

const STORAGE_KEY = "portal-courses";

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : demoCourses;
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const query = search.toLowerCase();
    return courses.filter((course) =>
      [course.id, course.courseCode, course.title, course.department]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [courses, search]);

  const handleDelete = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    setCourses((current) => current.filter((course) => course.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#102E46]">Courses</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage academic courses and their details.
          </p>
        </div>

        <Link
          to="/admin/courses/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#126b79]"
        >
          <Plus size={18} />
          Add Course
        </Link>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-[#102E46]">Course Directory</h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredCourses.length} courses found
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
            />
          </div>
        </div>

        <div className="mt-5 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Course ID</th>
                <th className="px-4 py-3 font-semibold">Course Code</th>
                <th className="px-4 py-3 font-semibold">Course Title</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Credits</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCourses.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-4 text-sm font-medium text-slate-600">{course.id}</td>
                  <td className="px-4 py-4 text-sm font-semibold text-[#102E46]">{course.courseCode}</td>
                  <td className="px-4 py-4 text-sm text-slate-700">{course.title}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{course.department}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{course.creditHours}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/admin/courses/${encodeURIComponent(course.id)}/edit`}
                        title="Edit course"
                        aria-label={`Edit ${course.courseCode}`}
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-[#167D8D] hover:text-[#167D8D]"
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(course.id)}
                        title="Delete course"
                        aria-label={`Delete ${course.courseCode}`}
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-red-200 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {filteredCourses.map((course) => (
            <div key={course.id} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">{course.id}</p>
                  <h3 className="mt-1 font-semibold text-[#102E46]">{course.courseCode}</h3>
                  <p className="mt-1 text-sm text-slate-700">{course.title}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link
                    to={`/admin/courses/${encodeURIComponent(course.id)}/edit`}
                    aria-label={`Edit ${course.courseCode}`}
                    className="rounded-lg border border-slate-200 p-2 text-[#167D8D]"
                  >
                    <Pencil size={16} />
                  </Link>
                  <button
                    onClick={() => handleDelete(course.id)}
                    aria-label={`Delete ${course.courseCode}`}
                    className="rounded-lg border border-slate-200 p-2 text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>{course.department}</span>
                <span>{course.creditHours} Credit Hours</span>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="py-12 text-center">
            <BookOpen className="mx-auto text-slate-300" size={32} />
            <p className="mt-3 text-sm font-medium text-slate-600">No courses found</p>
            <p className="mt-1 text-xs text-slate-400">Try another search or add a new course.</p>
          </div>
        )}
      </div>
    </div>
  );
}
