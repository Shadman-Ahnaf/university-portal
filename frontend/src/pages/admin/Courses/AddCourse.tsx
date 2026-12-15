
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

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

type CourseForm = {
  course_code: string;
  course_title: string;
  credit_hours: string;
  department_ids: number[];
  prerequisite_ids: number[];
};

const emptyForm: CourseForm = {
  course_code: "",
  course_title: "",
  credit_hours: "3",
  department_ids: [],
  prerequisite_ids: [],
};

export default function AddCourse() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const isEditing = Boolean(courseId);

  const [form, setForm] = useState<CourseForm>(emptyForm);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [prerequisiteOptions, setPrerequisiteOptions] = useState<Prerequisite[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const getHeaders = () => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("XSRF-TOKEN="))
      ?.split("=")[1];

    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      ...(token ? { "X-XSRF-TOKEN": decodeURIComponent(token) } : {}),
    };
  };

  // Load departments, prerequisite options, and existing course when editing.
  useEffect(() => {
    const loadFormData = async () => {
      try {
        const response = await fetch("/admin/courses", {
          headers: getHeaders(),
          credentials: "same-origin",
        });

        if (!response.ok) {
          throw new Error("Unable to load course information.");
        }

        const data = await response.json();

        setDepartments(data.departments || []);
        setPrerequisiteOptions(data.prerequisiteOptions || []);

        if (courseId) {
          const course: Course | undefined = data.courses.find(
            (item: Course) => String(item.id) === courseId
          );

          if (!course) {
            throw new Error("Course not found.");
          }

          setForm({
            course_code: course.course_code,
            course_title: course.course_title,
            credit_hours: String(course.credit_hours),
            department_ids: course.departments.map(
              (department) => department.id
            ),
            prerequisite_ids: course.prerequisites.map(
              (prerequisite) => prerequisite.id
            ),
          });
        }
      } catch (err) {
        console.error(err);
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading the form."
        );
      } finally {
        setLoading(false);
      }
    };

    loadFormData();
  }, [courseId]);

  const updateField = (
    field: keyof CourseForm,
    value: string | number[]
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const toggleDepartment = (departmentId: number) => {
    setForm((current) => ({
      ...current,
      department_ids: current.department_ids.includes(departmentId)
        ? current.department_ids.filter((id) => id !== departmentId)
        : [...current.department_ids, departmentId],
    }));
  };

  const togglePrerequisite = (prerequisiteId: number) => {
    setForm((current) => ({
      ...current,
      prerequisite_ids: current.prerequisite_ids.includes(prerequisiteId)
        ? current.prerequisite_ids.filter((id) => id !== prerequisiteId)
        : [...current.prerequisite_ids, prerequisiteId],
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (form.department_ids.length === 0) {
      setError("Please select at least one department.");
      return;
    }

    if (
      form.prerequisite_ids.includes(Number(courseId)) &&
      isEditing
    ) {
      setError("A course cannot be its own prerequisite.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        course_code: form.course_code.trim(),
        course_title: form.course_title.trim(),
        credit_hours: Number(form.credit_hours),
        department_ids: form.department_ids,
        prerequisite_ids: form.prerequisite_ids,
      };

      const url = isEditing
        ? `/admin/courses/${courseId}`
        : "/admin/courses";

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: getHeaders(),
        credentials: "same-origin",
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        const validationMessage = data.errors
          ? Object.values(data.errors).flat()[0]
          : null;

        throw new Error(
          (validationMessage as string) ||
            data.message ||
            "Unable to save the course."
        );
      }

      navigate("/admin/courses");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving the course."
      );
    } finally {
      setSaving(false);
    }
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

        <p className="mt-1 text-sm text-slate-500">
          {isEditing
            ? "Update course information and academic requirements."
            : "Create a course and assign it to one or more departments."}
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white py-12 text-center text-sm text-slate-500">
          Loading course information...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <h2 className="font-semibold text-[#102E46]">
              Course Information
            </h2>
          </div>

          <div className="space-y-6 p-5 sm:p-6">
            {/* Course Code */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course Code *
                </label>
                <input
                  required
                  value={form.course_code}
                  onChange={(e) =>
                    updateField("course_code", e.target.value)
                  }
                  placeholder="e.g. CSE 1101"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
                />
              </div>

              {/* Course Title */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course Title *
                </label>
                <input
                  required
                  value={form.course_title}
                  onChange={(e) =>
                    updateField("course_title", e.target.value)
                  }
                  placeholder="Enter course title"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
                />
              </div>

              {/* Credit Hours */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Credit Hours *
                </label>
                <input
                  required
                  type="number"
                  min="0.01"
                  max="99.99"
                  step="0.01"
                  value={form.credit_hours}
                  onChange={(e) =>
                    updateField("credit_hours", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
                />
              </div>
            </div>

            {/* Departments */}
            <div>
              <div className="mb-2">
                <label className="block text-sm font-medium text-slate-700">
                  Course Departments *
                </label>
                <p className="mt-1 text-xs text-slate-500">
                  Select all departments that can offer this course.
                </p>
              </div>

              <div className="grid gap-3 rounded-lg border border-slate-200 p-4 sm:grid-cols-2">
                {departments.map((department) => (
                  <label
                    key={department.id}
                    className="flex cursor-pointer items-center gap-3 rounded-md p-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={form.department_ids.includes(department.id)}
                      onChange={() => toggleDepartment(department.id)}
                      className="h-4 w-4 rounded border-slate-300 text-[#167D8D] focus:ring-[#167D8D]"
                    />
                    <span>
                      {department.name}
                      <span className="ml-1 text-xs text-slate-400">
                        ({department.code})
                      </span>
                    </span>
                  </label>
                ))}

                {departments.length === 0 && (
                  <p className="text-sm text-slate-500 sm:col-span-2">
                    No active departments available.
                  </p>
                )}
              </div>

              <p className="mt-2 text-xs text-slate-500">
                {form.department_ids.length} department(s) selected
              </p>
            </div>

            {/* Prerequisites */}
            <div>
              <div className="mb-2">
                <label className="block text-sm font-medium text-slate-700">
                  Prerequisite Courses
                </label>
                <p className="mt-1 text-xs text-slate-500">
                  Select the courses students must complete before taking this course.
                </p>
              </div>

              <div className="max-h-64 space-y-1 overflow-y-auto rounded-lg border border-slate-200 p-3">
                {prerequisiteOptions
                  .filter((course) => String(course.id) !== courseId)
                  .map((course) => (
                    <label
                      key={course.id}
                      className="flex cursor-pointer items-start gap-3 rounded-md p-2 text-sm hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={form.prerequisite_ids.includes(course.id)}
                        onChange={() => togglePrerequisite(course.id)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#167D8D] focus:ring-[#167D8D]"
                      />

                      <span>
                        <span className="font-medium text-[#102E46]">
                          {course.course_code}
                        </span>
                        <span className="ml-2 text-slate-600">
                          {course.course_title}
                        </span>
                      </span>
                    </label>
                  ))}

                {prerequisiteOptions.filter(
                  (course) => String(course.id) !== courseId
                ).length === 0 && (
                  <p className="p-2 text-sm text-slate-500">
                    No other courses available yet.
                  </p>
                )}
              </div>

              <p className="mt-2 text-xs text-slate-500">
                {form.prerequisite_ids.length} prerequisite(s) selected
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <Link
              to="/admin/courses"
              className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-center text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#126b79] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {saving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Save Course"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
