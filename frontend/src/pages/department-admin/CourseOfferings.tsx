
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  BookOpen,
  Users,
  Layers,
  Send,
  RefreshCw,
  X,
  UserPlus,
} from "lucide-react";

interface Course {
  id: number;
  course_code: string;
  course_title: string;
  credit_hours: number;
}

interface AcademicYear {
  id: number;
  name: string;
}

interface Semester {
  id: number;
  name: string;
  term_number: number;
  academic_year_id: number;
  academicYear?: AcademicYear;
  status?: string;
}

interface Faculty {
  id: number;
  faculty_number: string;
  designation: string;
  employment_status: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
}

interface FacultyAssignment {
  id: number;
  faculty?: Faculty;
}

interface Section {
  id: number;
  section_name: string;
  capacity: number;
  room: string | null;
  status: string;
  assignments?: FacultyAssignment[];
}

interface Offering {
  id: number;
  status: "draft" | "submitted" | "published" | string;
  course: Course;
  semester: Semester;
  sections: Section[];
  created_at?: string;
}

interface Department {
  id: number;
  name: string;
  code: string;
}

interface PageData {
  department: Department;
  courses: Course[];
  semesters: Semester[];
  faculty: Faculty[];
  offerings: Offering[];
}

const API = "/department-admin/course-offerings";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10";

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-[#102E46] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#194563] disabled:cursor-not-allowed disabled:opacity-50";

function getCsrfToken(): string {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="csrf-token"]'
  );

  if (meta?.content) return meta.content;

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith("XSRF-TOKEN="));

  return cookie ? decodeURIComponent(cookie.split("=")[1]) : "";
}

async function apiRequest<T>(
  url: string,
  method = "GET",
  body?: Record<string, unknown>
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  };

  if (body) {
    headers["Content-Type"] = "application/json";
  }

  const csrf = getCsrfToken();

  if (csrf && method !== "GET") {
    headers["X-CSRF-TOKEN"] = csrf;
    headers["X-XSRF-TOKEN"] = csrf;
  }

  const response = await fetch(url, {
    method,
    headers,
    credentials: "same-origin",
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const validationErrors = data.errors
      ? Object.values(data.errors).flat().join(" ")
      : "";

    throw new Error(
      validationErrors ||
        data.message ||
        `Request failed (${response.status}).`
    );
  }

  return data as T;
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    draft: "bg-slate-100 text-slate-700",
    submitted: "bg-amber-50 text-amber-700",
    published: "bg-emerald-50 text-emerald-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        styles[status] || "bg-slate-100 text-slate-700"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}

export default function CourseOfferings() {
  const [data, setData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showOfferingForm, setShowOfferingForm] = useState(false);
  const [showSectionForm, setShowSectionForm] = useState<number | null>(null);
  const [showFacultyForm, setShowFacultyForm] = useState<number | null>(null);

  const [courseId, setCourseId] = useState("");
  const [semesterId, setSemesterId] = useState("");

  const [sectionName, setSectionName] = useState("");
  const [capacity, setCapacity] = useState("35");
  const [room, setRoom] = useState("");

  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [startTime, setStartTime] = useState("10:00");

  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

  const [facultyId, setFacultyId] = useState<Record<number, string>>({});

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await apiRequest<PageData>(API);
      setData(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load course offerings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const offerings = data?.offerings ?? [];

  const activeOffering = offerings.find(
    (offering) => offering.id === showSectionForm
  );

  const requiredDays = Math.round(
  Number(activeOffering?.course.credit_hours ?? 0)
);

  const endTime = (() => {
    const [hours, minutes] = startTime.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes + 60;

    if (totalMinutes >= 24 * 60) return "";

    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;

    return `${String(endHours).padStart(2, "0")}:${String(endMinutes).padStart(2, "0")}`;
  })();

  const filteredOfferings = useMemo(() => {
    return offerings.filter((offering) => {
      const query = search.toLowerCase();

      const matchesSearch =
        offering.course?.course_code?.toLowerCase().includes(query) ||
        offering.course?.course_title?.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || offering.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [offerings, search, statusFilter]);

  const totalSections = offerings.reduce(
    (total, offering) => total + (offering.sections?.length ?? 0),
    0
  );

  const assignedSections = offerings.reduce(
    (total, offering) =>
      total +
      (offering.sections ?? []).filter(
        (section) => (section.assignments?.length ?? 0) > 0
      ).length,
    0
  );

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const createOffering = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetMessages();

    if (!courseId || !semesterId) {
      setError("Please select a course and semester.");
      return;
    }

    setSaving(true);

    try {
      await apiRequest(API, "POST", {
        course_id: Number(courseId),
        semester_id: Number(semesterId),
      });

      setShowOfferingForm(false);
      setCourseId("");
      setSemesterId("");
      setSuccess("Course offering created successfully.");

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create offering."
      );
    } finally {
      setSaving(false);
    }
  };

  const createSection = async (
    event: React.FormEvent<HTMLFormElement>,
    offeringId: number
  ) => {
    event.preventDefault();
    resetMessages();

    if (!sectionName.trim()) {
      setError("Please enter a section name.");
      return;
    }

    if (selectedDays.length !== requiredDays) {
      setError(`Please select exactly ${requiredDays} weekdays for this course.`);
      return;
    }

    if (!endTime) {
      setError(
        "Please choose a start time that allows the class to finish within the same day."
      );
      return;
    }

    setSaving(true);

    try {
      await apiRequest(`${API}/${offeringId}/sections`, "POST", {
        section_name: sectionName.trim().toUpperCase(),
        capacity: Number(capacity),
        room: room.trim(),
        days: selectedDays,
        start_time: startTime,
      });

      setShowSectionForm(null);
      setSectionName("");
      setCapacity("35");
      setRoom("");
      setSelectedDays([]);
      setStartTime("10:00");
      setSuccess("Section created successfully.");

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create section."
      );
    } finally {
      setSaving(false);
    }
  };

  const assignInstructor = async (
    event: React.FormEvent<HTMLFormElement>,
    sectionId: number
  ) => {
    event.preventDefault();
    resetMessages();

    const selectedFaculty = facultyId[sectionId];

    if (!selectedFaculty) {
      setError("Please select a faculty member.");
      return;
    }

    setSaving(true);

    try {
      await apiRequest(
        `/department-admin/course-sections/${sectionId}/assignment`,
        "PUT",
        {
          faculty_id: Number(selectedFaculty),
        }
      );

      setShowFacultyForm(null);
      setFacultyId((previous) => ({
        ...previous,
        [sectionId]: "",
      }));

      setSuccess("Instructor assigned successfully.");

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not assign instructor."
      );
    } finally {
      setSaving(false);
    }
  };

  const submitOffering = async (offering: Offering) => {
    resetMessages();


    const sections = offering.sections ?? [];

    if (sections.length === 0) {
      setError("Add at least one section before submitting.");
      return;
    }

    const incomplete = sections.some(
      (section) => (section.assignments?.length ?? 0) === 0
    );

    if (incomplete) {
      setError("Assign an instructor to every section before submitting.");
      return;
    }

    const confirmed = window.confirm(
      `Submit ${offering.course.course_code} for Super Admin review?`
    );

    if (!confirmed) return;

    setSaving(true);

    try {
      await apiRequest(`${API}/${offering.id}/submit`, "POST");

      setSuccess("Course offering submitted for review.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not submit offering."
      );
    } finally {
      setSaving(false);
    }
  };

  const getInstructorName = (section: Section) => {
    const instructor = section.assignments?.[0]?.faculty;

    return instructor?.user?.name || "Not assigned";
  };

  const getInstructorDesignation = (section: Section) => {
    return section.assignments?.[0]?.faculty?.designation || "";
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Course Offerings
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {data?.department?.name || "Department"} · Manage semester courses,
            sections and instructors.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadData}
            disabled={loading}
            className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 hover:bg-slate-50"
            title="Refresh"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </button>

          <button
            onClick={() => {
              resetMessages();
              setShowOfferingForm(true);
            }}
            className={buttonClass}
          >
            <Plus size={17} />
            Create Offering
          </button>
        </div>
      </div>

      {/* Notifications */}
      {error && (
        <div className="flex items-start justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button onClick={() => setError("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-start justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span>{success}</span>
          <button onClick={() => setSuccess("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Offerings</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {offerings.length}
              </p>
            </div>
            <BookOpen size={25} className="text-[#167D8D]" />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Sections</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {totalSections}
              </p>
            </div>
            <Layers size={25} className="text-blue-700" />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Assigned Sections</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {assignedSections}
              </p>
            </div>
            <Users size={25} className="text-emerald-700" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search course code or title..."
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
        >
          <option value="all">All Statuses</option>
          <option value="draft">Draft</option>
          <option value="submitted">Submitted</option>
          <option value="published">Published</option>
        </select>
      </div>

      {/* Offerings */}
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500">
          Loading course offerings...
        </div>
      ) : filteredOfferings.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
          <BookOpen size={34} className="mx-auto text-slate-300" />
          <p className="mt-3 font-medium text-slate-700">
            No course offerings found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Create an offering to begin managing sections.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredOfferings.map((offering) => (
            <div
              key={offering.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-semibold text-slate-800">
                      {offering.course?.course_code}
                    </h2>
                    <StatusBadge status={offering.status} />
                  </div>

                  <p className="mt-1 text-sm text-slate-600">
                    {offering.course?.course_title}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {offering.course?.credit_hours} credits ·{" "}
                    {offering.semester?.name}
                    {offering.semester?.term_number
                      ? ` · Term ${offering.semester.term_number}`
                      : ""}
                  </p>
                </div>

                {offering.status === "draft" && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        resetMessages();
                        setSectionName("");
setCapacity("35");
setRoom("");
setSelectedDays([]);
setStartTime("10:00");
setShowSectionForm(offering.id);
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Plus size={16} />
                      Add Section
                    </button>

                    <button
                      onClick={() => submitOffering(offering)}
                      disabled={saving}
                      className={buttonClass}
                    >
                      <Send size={15} />
                      Submit Offering
                    </button>
                  </div>
                )}
              </div>

              {/* Section table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-medium">Section</th>
                      <th className="px-5 py-3 font-medium">Capacity</th>
                      <th className="px-5 py-3 font-medium">Room</th>
                      <th className="px-5 py-3 font-medium">Instructor</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                      {offering.status === "draft" && (
                        <th className="px-5 py-3 text-right font-medium">
                          Action
                        </th>
                      )}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {(offering.sections ?? []).map((section) => (
                      <tr key={section.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-medium text-slate-800">
                          {section.section_name}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {section.capacity}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {section.room || "Not specified"}
                        </td>

                        <td className="px-5 py-4">
                          <p
                            className={`font-medium ${
                              getInstructorName(section) === "Not assigned"
                                ? "text-amber-600"
                                : "text-slate-700"
                            }`}
                          >
                            {getInstructorName(section)}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {getInstructorDesignation(section)}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={section.status} />
                        </td>

                        {offering.status === "draft" && (
                          <td className="px-5 py-4 text-right">
                            <button
                              onClick={() => {
                                resetMessages();
                                setShowFacultyForm(section.id);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-[#102E46] hover:bg-slate-50"
                            >
                              <UserPlus size={14} />
                              Assign Faculty
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}

                    {(offering.sections ?? []).length === 0 && (
                      <tr>
                        <td
                          colSpan={offering.status === "draft" ? 6 : 5}
                          className="px-5 py-8 text-center text-sm text-slate-500"
                        >
                          No sections added yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Offering Modal */}
      {showOfferingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <form
            onSubmit={createOffering}
            className="my-auto w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Create Course Offering
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Select a course and semester.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowOfferingForm(false)}
                className="text-slate-500 hover:text-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <label className="block text-sm font-medium text-slate-700">
              Course *
              <select
                required
                value={courseId}
                onChange={(event) => setCourseId(event.target.value)}
                className={inputClass}
              >
                <option value="">Select Course</option>
                {(data?.courses ?? []).map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.course_code} - {course.course_title} (
                    {course.credit_hours} credits)
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-4 block text-sm font-medium text-slate-700">
              Semester *
              <select
                required
                value={semesterId}
                onChange={(event) => setSemesterId(event.target.value)}
                className={inputClass}
              >
                <option value="">Select Semester</option>
                {(data?.semesters ?? []).map((semester) => (
                  <option key={semester.id} value={semester.id}>
                    {semester.name}
                    {semester.term_number
                      ? ` - Term ${semester.term_number}`
                      : ""}
                    {semester.academicYear?.name
                      ? ` (${semester.academicYear.name})`
                      : ""}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowOfferingForm(false)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button type="submit" disabled={saving} className={buttonClass}>
                {saving ? "Creating..." : "Create Offering"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Section Modal */}
      {showSectionForm !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <form
            onSubmit={(event) =>
              createSection(event, showSectionForm)
            }
            className="my-auto w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Add Course Section
              </h2>

              <button
                type="button"
                onClick={() => setShowSectionForm(null)}
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <label className="block text-sm font-medium text-slate-700">
              Section Name *
              <input
                required
                maxLength={20}
                value={sectionName}
                onChange={(event) =>
                  setSectionName(event.target.value.toUpperCase())
                }
                placeholder="e.g. A"
                className={inputClass}
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-slate-700">
              Student Capacity *
              <input
                required
                type="number"
                min="1"
                max="200"
                value={capacity}
                onChange={(event) => setCapacity(event.target.value)}
                className={inputClass}
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-slate-700">
              Room
              <input
                value={room}
                onChange={(event) => setRoom(event.target.value)}
                placeholder="e.g. Room 301"
                className={inputClass}
              />
            </label>

<div className="mt-4">
  <p className="text-sm font-medium text-slate-700">
    Class Days * ({requiredDays} {requiredDays === 1 ? "day" : "days"} required)
  </p>

  <div className="mt-2 grid grid-cols-5 gap-2">
    {weekdays.map((day) => {
      const selected = selectedDays.includes(day);
      const limitReached = selectedDays.length >= requiredDays;

      return (
        <button
          key={day}
          type="button"
          onClick={() => {
            setSelectedDays((previous) =>
              selected
                ? previous.filter((item) => item !== day)
                : limitReached
                  ? previous
                  : [...previous, day]
            );
          }}
          className={`rounded-lg border px-2 py-2 text-xs font-medium transition ${
            selected
              ? "border-[#167D8D] bg-[#167D8D]/10 text-[#167D8D]"
              : "border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          {day.slice(0, 3)}
        </button>
      );
    })}
  </div>

  <p className="mt-1 text-xs text-slate-500">
    Friday and Saturday are off. Select exactly {requiredDays} days.
  </p>
</div>

<div className="mt-4 grid grid-cols-2 gap-4">
  <label className="block text-sm font-medium text-slate-700">
    Class Starts *
    <input
      required
      type="time"
      value={startTime}
      onChange={(event) => setStartTime(event.target.value)}
      className={inputClass}
    />
  </label>

  <label className="block text-sm font-medium text-slate-700">
    Class Ends
    <input
      type="time"
      value={endTime}
      readOnly
      className={`${inputClass} bg-slate-50`}
    />
  </label>
</div>


            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSectionForm(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button type="submit" disabled={saving} className={buttonClass}>
                {saving ? "Saving..." : "Add Section"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assign Faculty Modal */}
      {showFacultyForm !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <form
            onSubmit={(event) =>
              assignInstructor(event, showFacultyForm)
            }
            className="my-auto w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Assign Instructor
              </h2>

              <button
                type="button"
                onClick={() => setShowFacultyForm(null)}
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <label className="block text-sm font-medium text-slate-700">
              Select Faculty Member *
              <select
                required
                value={facultyId[showFacultyForm] || ""}
                onChange={(event) =>
                  setFacultyId((previous) => ({
                    ...previous,
                    [showFacultyForm]: event.target.value,
                  }))
                }
                className={inputClass}
              >
                <option value="">Select Faculty</option>
                {(data?.faculty ?? []).map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.user?.name || member.faculty_number} -{" "}
                    {member.designation}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowFacultyForm(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button type="submit" disabled={saving} className={buttonClass}>
                {saving ? "Assigning..." : "Assign Instructor"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
