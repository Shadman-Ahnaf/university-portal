
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

type Course = {
  id: string;
  courseCode: string;
  title: string;
  department: string;
  creditHours: number;
  description: string;
  status: "Active" | "Inactive";
};

const STORAGE_KEY = "portal-courses";

const departments = [
  "Computer Science and Engineering",
  "Electrical and Electronic Engineering",
  "Civil Engineering",
  "Mechanical Engineering",
  "Department of English",
  "Business Administration",
  "Finance",
  "Agriculture",
];

const emptyForm = {
  courseCode: "",
  title: "",
  department: "",
  creditHours: "3",
  description: "",
  status: "Active" as "Active" | "Inactive",
};

export default function AddCourse() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const isEditing = Boolean(courseId);

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!courseId) return;

    const courses: Course[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const course = courses.find((item) => item.id === courseId);

    if (course) {
      setForm({
        courseCode: course.courseCode,
        title: course.title,
        department: course.department,
        creditHours: String(course.creditHours),
        description: course.description || "",
        status: course.status,
      });
    }
  }, [courseId]);

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const courses: Course[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    const duplicate = courses.some(
      (course) =>
        course.courseCode.toLowerCase() === form.courseCode.trim().toLowerCase() &&
        course.id !== courseId
    );

    if (duplicate) {
      setError("A course with this course code already exists.");
      return;
    }

    if (isEditing) {
      const updated = courses.map((course) =>
        course.id === courseId
          ? {
              ...course,
              ...form,
              courseCode: form.courseCode.trim(),
              title: form.title.trim(),
              creditHours: Number(form.creditHours),
            }
          : course
      );

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } else {
      const newCourse: Course = {
        id: `CRS-${Date.now()}`,
        ...form,
        courseCode: form.courseCode.trim(),
        title: form.title.trim(),
        creditHours: Number(form.creditHours),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify([...courses, newCourse]));
    }

    navigate("/admin/courses");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          to="/admin/courses"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#167D8D]"
        >
          <ArrowLeft size={17} />
          Back to Courses
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-[#102E46]">
          {isEditing ? "Edit Course" : "Add Course"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-[#102E46]">Course Information</h2>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Course Code *</label>
            <input
              required
              value={form.courseCode}
              onChange={(e) => updateField("courseCode", e.target.value)}
              placeholder="e.g. CSE 1101"
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Course Title *</label>
            <input
              required
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Enter course title"
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Department *</label>
            <select
              required
              value={form.department}
              onChange={(e) => updateField("department", e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
            >
              <option value="">Select department</option>
              {departments.map((department) => (
                <option key={department} value={department}>{department}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Credit Hours *</label>
            <input
              required
              type="number"
              min="1"
              max="12"
              step="1"
              value={form.creditHours}
              onChange={(e) => updateField("creditHours", e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Course Status</label>
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">Course Description</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Enter course description or learning overview"
              className="w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600 sm:col-span-2">{error}</p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
          <Link
            to="/admin/courses"
            className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-center text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#126b79]"
          >
            <Save size={17} />
            {isEditing ? "Save Changes" : "Save Course"}
          </button>
        </div>
      </form>
    </div>
  );
}
