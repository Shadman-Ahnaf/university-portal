
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Plus, Search, Pencil, Power } from "lucide-react";

type Department = {
  id: number;
  name: string;
  code: string;
};

type Prerequisite = {
  id: number;
  course_code: string;
  course_title: string;
};

type Course = {
  id: number;
  course_code: string;
  course_title: string;
  credit_hours: number;
  is_active: boolean;
  departments: Department[];
  prerequisites: Prerequisite[];
};

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const getHeaders = () => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("XSRF-TOKEN="))
      ?.split("=")[1];

    return {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
      ...(token ? { "X-XSRF-TOKEN": decodeURIComponent(token) } : {}),
    };
  };

  const loadCourses = async () => {
    try {
      const response = await fetch("/admin/courses", {
        headers: getHeaders(),
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Failed to load courses.");
      }

      const data = await response.json();
      setCourses(data.courses);
    } catch (error) {
      console.error(error);
      alert("Unable to load courses. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    const query = search.toLowerCase();

    return courses.filter((course) =>
      [
        String(course.id),
        course.course_code,
        course.course_title,
        ...course.departments.map((department) => department.name),
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [courses, search]);

  const handleToggleStatus = async (id: number) => {
    if (
      !window.confirm(
        "Are you sure you want to change this course's status?"
      )
    ) {
      return;
    }

    try {
      const response = await fetch(`/admin/courses/${id}/status`, {
        method: "PATCH",
        headers: getHeaders(),
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Status update failed.");
      }

      const data = await response.json();

      setCourses((current) =>
        current.map((course) =>
          course.id === id
            ? { ...course, is_active: data.is_active }
            : course
        )
      );
    } catch (error) {
      console.error(error);
      alert("Unable to update course status.");
    }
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
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
            />
          </div>
        </div>

        {loading ? (
          <p className="py-12 text-center text-sm text-slate-500">
            Loading courses...
          </p>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[900px] text-left">
                <thead>
                  <tr className="border-y border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-4 py-3 font-semibold">Course ID</th>
                    <th className="px-4 py-3 font-semibold">Course Code</th>
                    <th className="px-4 py-3 font-semibold">Course Title</th>
                    <th className="px-4 py-3 font-semibold">Department(s)</th>
                    <th className="px-4 py-3 font-semibold">Credits</th>
                    <th className="px-4 py-3 font-semibold">Prerequisites</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-4 text-sm font-medium text-slate-600">
                        {course.id}
                      </td>

                      <td className="px-4 py-4 text-sm font-semibold text-[#102E46]">
                        {course.course_code}
                      </td>

                      <td className="px-4 py-4 text-sm text-slate-700">
                        {course.course_title}
                      </td>

                      <td className="px-4 py-4 text-sm text-slate-600">
                        {course.departments
                          .map((department) => department.name)
                          .join(", ") || "—"}
                      </td>

                      <td className="px-4 py-4 text-sm text-slate-600">
                        {Number(course.credit_hours)}
                      </td>

                      <td className="px-4 py-4 text-sm text-slate-600">
                        {course.prerequisites.length > 0
                          ? course.prerequisites
                              .map((item) => item.course_code)
                              .join(", ")
                          : "None"}
                      </td>

                      <td className="px-4 py-4 text-sm">
                        <span
                          className={
                            course.is_active
                              ? "font-medium text-green-600"
                              : "font-medium text-red-500"
                          }
                        >
                          {course.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/admin/courses/${course.id}/edit`}
                            title="Edit course"
                            aria-label={`Edit ${course.course_code}`}
                            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-[#167D8D] hover:text-[#167D8D]"
                          >
                            <Pencil size={16} />
                          </Link>

                          <button
                            onClick={() => handleToggleStatus(course.id)}
                            title={
                              course.is_active
                                ? "Deactivate course"
                                : "Activate course"
                            }
                            aria-label={`Change status of ${course.course_code}`}
                            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-[#167D8D] hover:text-[#167D8D]"
                          >
                            <Power size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="mt-4 space-y-3 md:hidden">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-lg border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        Course ID: {course.id}
                      </p>

                      <h3 className="mt-1 font-semibold text-[#102E46]">
                        {course.course_code}
                      </h3>

                      <p className="mt-1 text-sm text-slate-700">
                        {course.course_title}
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <Link
                        to={`/admin/courses/${course.id}/edit`}
                        aria-label={`Edit ${course.course_code}`}
                        className="rounded-lg border border-slate-200 p-2 text-[#167D8D]"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        onClick={() => handleToggleStatus(course.id)}
                        aria-label={`Change status of ${course.course_code}`}
                        className="rounded-lg border border-slate-200 p-2 text-slate-500"
                      >
                        <Power size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <p>
                      <span className="font-medium">Departments:</span>{" "}
                      {course.departments
                        .map((department) => department.name)
                        .join(", ") || "—"}
                    </p>

                    <p>
                      <span className="font-medium">Credits:</span>{" "}
                      {Number(course.credit_hours)}
                    </p>

                    <p>
                      <span className="font-medium">Prerequisites:</span>{" "}
                      {course.prerequisites.length > 0
                        ? course.prerequisites
                            .map((item) => item.course_code)
                            .join(", ")
                        : "None"}
                    </p>

                    <p>
                      <span className="font-medium">Status:</span>{" "}
                      <span
                        className={
                          course.is_active
                            ? "font-medium text-green-600"
                            : "font-medium text-red-500"
                        }
                      >
                        {course.is_active ? "Active" : "Inactive"}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="py-12 text-center">
                <BookOpen
                  className="mx-auto text-slate-300"
                  size={32}
                />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  No courses found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try another search or add a new course.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
