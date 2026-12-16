
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Filter,
  Eye,
  X,
  RefreshCw,
} from "lucide-react";

interface Course {
  id: number;
  code: string;
  title: string;
  description: string | null;
  credits: number;
  type: string | null;
  status: "Active" | "Inactive";
}

interface CoursesResponse {
  department: {
    id: number;
    name: string;
    code: string;
  };
  courses: Course[];
  total_courses: number;
  active_courses: number;
  total_credit_hours: number;
}

export default function DepartmentCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [department, setDepartment] = useState<CoursesResponse["department"] | null>(null);
  const [totalCourses, setTotalCourses] = useState(0);
  const [activeCourses, setActiveCourses] = useState(0);
  const [totalCreditHours, setTotalCreditHours] = useState(0);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/department-admin/courses", {
        method: "GET",
        credentials: "same-origin",
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      if (!response.ok) {
        throw new Error(
          response.status === 403
            ? "You are not authorized to view these courses."
            : "Failed to load courses. Please try again."
        );
      }

      const data: CoursesResponse = await response.json();

      setDepartment(data.department);
      setCourses(data.courses);
      setTotalCourses(data.total_courses);
      setActiveCourses(data.active_courses);
      setTotalCreditHours(data.total_credit_hours);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading courses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        course.code.toLowerCase().includes(searchValue) ||
        course.title.toLowerCase().includes(searchValue);

      const matchesType =
        typeFilter === "All" || course.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [courses, search, typeFilter]);

  const courseTypes = useMemo(() => {
    return Array.from(
      new Set(
        courses
          .map((course) => course.type)
          .filter((type): type is string => Boolean(type))
      )
    ).sort();
  }, [courses]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Course Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {department
              ? `${department.name} (${department.code})`
              : "Department Courses"}
          </p>
        </div>

        <button
          onClick={fetchCourses}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Courses</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">
            {loading ? "—" : totalCourses}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Active Courses</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-700">
            {loading ? "—" : activeCourses}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Credit Hours</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">
            {loading ? "—" : totalCreditHours}
          </p>
        </div>
      </div>

      {/* Courses Table */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by course code or title"
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-500" />
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Course Types</option>
              {courseTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-700">{error}</p>
            <button
              onClick={fetchCourses}
              className="mt-2 text-sm font-medium text-red-700 underline"
            >
              Try again
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Course Code</th>
                <th className="px-5 py-4 font-medium">Course Title</th>
                <th className="px-5 py-4 font-medium">Credits</th>
                <th className="px-5 py-4 font-medium">Type</th>
                <th className="px-5 py-4 font-medium">Description</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-center font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    Loading courses...
                  </td>
                </tr>
              ) : !error && filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-700">
                      {course.code}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {course.title}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {course.credits}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {course.type || "Not specified"}
                    </td>

                    <td className="max-w-[200px] truncate px-5 py-4 text-slate-600">
                      {course.description || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          course.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {course.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center">
                        <button
                          onClick={() => setSelectedCourse(course)}
                          aria-label="View course"
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    {error
                      ? "Courses could not be loaded."
                      : "No courses found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {loading ? "—" : filteredCourses.length} of{" "}
          {loading ? "—" : courses.length} courses
        </div>
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Course Details
              </h2>

              <button
                onClick={() => setSelectedCourse(null)}
                className="text-slate-500 hover:text-slate-800"
                aria-label="Close course details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Course Code</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.code}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Course Title</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.title}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Credit Hours</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.credits}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Course Type</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.type || "Not specified"}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Description</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.description || "No description available"}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Status</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.status}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedCourse(null)}
                className="rounded-lg bg-[#123B68] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0d2e52]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
