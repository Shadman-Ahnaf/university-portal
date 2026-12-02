
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Eye,
  Plus,
  BookOpen,
  Pencil,
  X,
} from "lucide-react";

interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  type: "Core" | "Elective" | "General";
  level: string;
  semester: string;
  status: "Active" | "Inactive";
}

const initialCourses: Course[] = [
  {
    id: "1",
    code: "CSE101",
    title: "Introduction to Computer Science",
    credits: 3,
    type: "Core",
    level: "Level 1",
    semester: "Semester 1",
    status: "Active",
  },
  {
    id: "2",
    code: "CSE102",
    title: "Structured Programming",
    credits: 3,
    type: "Core",
    level: "Level 1",
    semester: "Semester 1",
    status: "Active",
  },
  {
    id: "3",
    code: "CSE201",
    title: "Data Structures",
    credits: 3,
    type: "Core",
    level: "Level 2",
    semester: "Semester 1",
    status: "Active",
  },
  {
    id: "4",
    code: "CSE302",
    title: "Artificial Intelligence",
    credits: 3,
    type: "Elective",
    level: "Level 3",
    semester: "Semester 2",
    status: "Active",
  },
  {
    id: "5",
    code: "CSE401",
    title: "Project and Thesis",
    credits: 6,
    type: "Core",
    level: "Level 4",
    semester: "Semester 2",
    status: "Inactive",
  },
];

const emptyCourse: Course = {
  id: "",
  code: "",
  title: "",
  credits: 3,
  type: "Core",
  level: "Level 1",
  semester: "Semester 1",
  status: "Active",
};

export default function DepartmentCourses() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState("");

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

  const closeForm = () => {
    setIsAdding(false);
    setEditingCourse(null);
    setError("");
  };

  const saveCourse = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const code = String(formData.get("code")).trim().toUpperCase();
    const title = String(formData.get("title")).trim();

    if (!code || !title) {
      setError("Course code and title are required.");
      return;
    }

    const duplicate = courses.some(
      (course) =>
        course.code.toLowerCase() === code.toLowerCase() &&
        course.id !== editingCourse?.id
    );

    if (duplicate) {
      setError("A course with this code already exists.");
      return;
    }

    const courseData: Course = {
      id: editingCourse?.id ?? Date.now().toString(),
      code,
      title,
      credits: Number(formData.get("credits")),
      type: formData.get("type") as Course["type"],
      level: String(formData.get("level")),
      semester: String(formData.get("semester")),
      status: formData.get("status") as Course["status"],
    };

    if (editingCourse) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingCourse.id ? courseData : course
        )
      );
    } else {
      setCourses((previous) => [...previous, courseData]);
    }

    closeForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Course Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Computer Science & Engineering
          </p>
        </div>

        <button
          onClick={() => {
            setEditingCourse(null);
            setIsAdding(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123B68] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0d2e52]"
        >
          <Plus size={17} />
          Add Course
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Courses</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">
            {courses.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Active Courses</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-700">
            {courses.filter((course) => course.status === "Active").length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Credit Hours</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">
            {courses.reduce((total, course) => total + course.credits, 0)}
          </p>
        </div>
      </div>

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
              <option value="Core">Core</option>
              <option value="Elective">Elective</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Course Code</th>
                <th className="px-5 py-4 font-medium">Course Title</th>
                <th className="px-5 py-4 font-medium">Credits</th>
                <th className="px-5 py-4 font-medium">Type</th>
                <th className="px-5 py-4 font-medium">Level / Semester</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-center font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCourses.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {course.code}
                  </td>
                  <td className="px-5 py-4 text-slate-700">{course.title}</td>
                  <td className="px-5 py-4 text-slate-600">
                    {course.credits}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{course.type}</td>
                  <td className="px-5 py-4 text-slate-600">
                    {course.level} / {course.semester}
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
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setSelectedCourse(course)}
                        aria-label="View course"
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => {
                          setEditingCourse(course);
                          setIsAdding(true);
                        }}
                        aria-label="Edit course"
                        className="rounded-lg border border-slate-200 p-2 text-blue-700 hover:bg-blue-50"
                      >
                        <Pencil size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCourses.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                    No courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredCourses.length} of {courses.length} courses
        </div>
      </div>

      {(isAdding || editingCourse) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <form
            onSubmit={saveCourse}
            className="my-auto w-full max-w-xl rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                {editingCourse ? "Edit Course" : "Add New Course"}
              </h2>
              <button type="button" onClick={closeForm}>
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-sm text-slate-700">
                Course Code *
                <input
                  name="code"
                  required
                  defaultValue={editingCourse?.code ?? ""}
                  placeholder="e.g. CSE101"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm text-slate-700">
                Course Title *
                <input
                  name="title"
                  required
                  defaultValue={editingCourse?.title ?? ""}
                  placeholder="Enter course title"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm text-slate-700">
                Credit Hours
                <input
                  name="credits"
                  type="number"
                  min="1"
                  max="12"
                  required
                  defaultValue={editingCourse?.credits ?? 3}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm text-slate-700">
                Course Type
                <select
                  name="type"
                  defaultValue={editingCourse?.type ?? "Core"}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="Core">Core</option>
                  <option value="Elective">Elective</option>
                  <option value="General">General</option>
                </select>
              </label>

              <label className="text-sm text-slate-700">
                Level
                <select
                  name="level"
                  defaultValue={editingCourse?.level ?? "Level 1"}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  {["Level 1", "Level 2", "Level 3", "Level 4"].map((level) => (
                    <option key={level}>{level}</option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-slate-700">
                Semester
                <select
                  name="semester"
                  defaultValue={editingCourse?.semester ?? "Semester 1"}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  {["Semester 1", "Semester 2", "Semester 3"].map((semester) => (
                    <option key={semester}>{semester}</option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-slate-700 sm:col-span-2">
                Status
                <select
                  name="status"
                  defaultValue={editingCourse?.status ?? "Active"}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>
            </div>

            {error && (
              <p className="mt-4 text-sm text-red-600">{error}</p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeForm}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#123B68] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0d2e52]"
              >
                {editingCourse ? "Save Changes" : "Add Course"}
              </button>
            </div>
          </form>
        </div>
      )}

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
                  {selectedCourse.type}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Level / Semester</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.level} / {selectedCourse.semester}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Status</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedCourse.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
