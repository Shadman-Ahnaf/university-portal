
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Users,
  BookOpen,
  X,
  ClipboardList,
} from "lucide-react";

interface Course {
  code: string;
  title: string;
  credits: number;
}

interface Faculty {
  id: string;
  name: string;
  designation: string;
}

interface Assignment {
  id: string;
  courseCode: string;
  section: string;
  facultyId: string;
  semester: string;
  academicYear: string;
  capacity: number;
  schedule: string;
  status: "Active" | "Inactive";
}

const courses: Course[] = [
  { code: "CSE101", title: "Introduction to Computer Science", credits: 3 },
  { code: "CSE102", title: "Structured Programming", credits: 3 },
  { code: "CSE201", title: "Data Structures", credits: 3 },
  { code: "CSE302", title: "Artificial Intelligence", credits: 3 },
  { code: "CSE401", title: "Project and Thesis", credits: 6 },
];

const faculty: Faculty[] = [
  { id: "FAC-001", name: "Dr. Mahmud Hasan", designation: "Professor" },
  { id: "FAC-002", name: "Dr. Nusrat Karim", designation: "Associate Professor" },
  { id: "FAC-003", name: "Md. Arif Hossain", designation: "Assistant Professor" },
  { id: "FAC-004", name: "Farzana Rahman", designation: "Lecturer" },
  { id: "FAC-005", name: "Sabbir Ahmed", designation: "Lecturer" },
];

const initialAssignments: Assignment[] = [
  {
    id: "ASN-001",
    courseCode: "CSE101",
    section: "A",
    facultyId: "FAC-001",
    semester: "Fall",
    academicYear: "2026",
    capacity: 35,
    schedule: "Sun, Tue · 10:00 AM",
    status: "Active",
  },
  {
    id: "ASN-002",
    courseCode: "CSE101",
    section: "B",
    facultyId: "FAC-003",
    semester: "Fall",
    academicYear: "2026",
    capacity: 35,
    schedule: "Mon, Wed · 11:30 AM",
    status: "Active",
  },
  {
    id: "ASN-003",
    courseCode: "CSE102",
    section: "A",
    facultyId: "FAC-002",
    semester: "Fall",
    academicYear: "2026",
    capacity: 30,
    schedule: "Sun, Tue · 01:00 PM",
    status: "Active",
  },
  {
    id: "ASN-004",
    courseCode: "CSE201",
    section: "A",
    facultyId: "FAC-005",
    semester: "Fall",
    academicYear: "2026",
    capacity: 35,
    schedule: "Mon, Wed · 09:00 AM",
    status: "Active",
  },
];

const emptyForm = {
  courseCode: "",
  section: "A",
  facultyId: "",
  semester: "Fall",
  academicYear: "2026",
  capacity: "35",
  schedule: "",
  status: "Active" as Assignment["status"],
};

export default function CourseAssignments() {
  const [assignments, setAssignments] =
    useState<Assignment[]>(initialAssignments);
  const [search, setSearch] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Assignment | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const course = courses.find(
        (item) => item.code === assignment.courseCode
      );
      const instructor = faculty.find(
        (item) => item.id === assignment.facultyId
      );

      const query = search.toLowerCase();

      const matchesSearch =
        assignment.courseCode.toLowerCase().includes(query) ||
        (course?.title.toLowerCase().includes(query) ?? false) ||
        (instructor?.name.toLowerCase().includes(query) ?? false) ||
        assignment.section.toLowerCase().includes(query);

      const matchesSemester =
        semesterFilter === "All" ||
        `${assignment.semester} ${assignment.academicYear}` === semesterFilter;

      const matchesStatus =
        statusFilter === "All" || assignment.status === statusFilter;

      return matchesSearch && matchesSemester && matchesStatus;
    });
  }, [assignments, search, semesterFilter, statusFilter]);

  const openAddForm = () => {
    setEditing(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (assignment: Assignment) => {
    setEditing(assignment);
    setForm({
      courseCode: assignment.courseCode,
      section: assignment.section,
      facultyId: assignment.facultyId,
      semester: assignment.semester,
      academicYear: assignment.academicYear,
      capacity: String(assignment.capacity),
      schedule: assignment.schedule,
      status: assignment.status,
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.courseCode || !form.facultyId || !form.schedule.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    const duplicate = assignments.some(
      (assignment) =>
        assignment.id !== editing?.id &&
        assignment.courseCode === form.courseCode &&
        assignment.section.toLowerCase() === form.section.toLowerCase() &&
        assignment.semester === form.semester &&
        assignment.academicYear === form.academicYear
    );

    if (duplicate) {
      setError(
        "This course section already exists for the selected semester and academic year."
      );
      return;
    }

    const assignmentData: Assignment = {
      id: editing?.id ?? `ASN-${Date.now()}`,
      courseCode: form.courseCode,
      section: form.section.trim().toUpperCase(),
      facultyId: form.facultyId,
      semester: form.semester,
      academicYear: form.academicYear.trim(),
      capacity: Number(form.capacity),
      schedule: form.schedule.trim(),
      status: form.status,
    };

    if (editing) {
      setAssignments((previous) =>
        previous.map((item) =>
          item.id === editing.id ? assignmentData : item
        )
      );
      setSuccess("Assignment updated successfully.");
    } else {
      setAssignments((previous) => [...previous, assignmentData]);
      setSuccess("Course section assigned successfully.");
    }

    closeForm();
  };

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this course assignment?"
    );

    if (confirmed) {
      setAssignments((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const getCourse = (code: string) =>
    courses.find((course) => course.code === code);

  const getFaculty = (id: string) =>
    faculty.find((member) => member.id === id);

  const activeCount = assignments.filter(
    (item) => item.status === "Active"
  ).length;

  const totalSections = new Set(
    assignments.map(
      (item) =>
        `${item.courseCode}-${item.section}-${item.semester}-${item.academicYear}`
    )
  ).size;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Course & Section Assignments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Computer Science & Engineering
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123B68] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0d2e52]"
        >
          <Plus size={17} />
          Assign Course
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Assignments</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {assignments.length}
              </p>
            </div>
            <ClipboardList className="text-blue-700" size={25} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Active Sections</p>
              <p className="mt-2 text-2xl font-semibold text-emerald-700">
                {activeCount}
              </p>
            </div>
            <BookOpen className="text-emerald-700" size={25} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Assigned Faculty</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {new Set(assignments.map((item) => item.facultyId)).size}
              </p>
            </div>
            <Users className="text-violet-700" size={25} />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search course, section or faculty"
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={semesterFilter}
            onChange={(event) => setSemesterFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Semesters</option>
            <option value="Spring 2026">Spring 2026</option>
            <option value="Summer 2026">Summer 2026</option>
            <option value="Fall 2026">Fall 2026</option>
            <option value="Spring 2027">Spring 2027</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Course</th>
                <th className="px-5 py-4 font-medium">Section</th>
                <th className="px-5 py-4 font-medium">Assigned Faculty</th>
                <th className="px-5 py-4 font-medium">Semester</th>
                <th className="px-5 py-4 font-medium">Capacity</th>
                <th className="px-5 py-4 font-medium">Schedule</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-center font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredAssignments.map((assignment) => {
                const course = getCourse(assignment.courseCode);
                const instructor = getFaculty(assignment.facultyId);

                return (
                  <tr key={assignment.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-800">
                        {assignment.courseCode}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {course?.title}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-blue-50 px-3 py-1 font-medium text-blue-700">
                        {assignment.section}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-700">
                        {instructor?.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {instructor?.designation}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {assignment.semester} {assignment.academicYear}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {assignment.capacity} students
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {assignment.schedule}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          assignment.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {assignment.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEditForm(assignment)}
                          aria-label="Edit assignment"
                          className="rounded-lg border border-slate-200 p-2 text-blue-700 hover:bg-blue-50"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(assignment.id)}
                          aria-label="Delete assignment"
                          className="rounded-lg border border-slate-200 p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredAssignments.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-slate-500">
                    No course assignments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredAssignments.length} of {assignments.length} assignments
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <form
            onSubmit={handleSubmit}
            className="my-auto w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                {editing ? "Edit Course Assignment" : "Assign Course & Section"}
              </h2>
              <button type="button" onClick={closeForm}>
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-sm text-slate-700">
                Course *
                <select
                  required
                  value={form.courseCode}
                  onChange={(event) =>
                    setForm({ ...form, courseCode: event.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="">Select Course</option>
                  {courses.map((course) => (
                    <option key={course.code} value={course.code}>
                      {course.code} - {course.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-slate-700">
                Section *
                <input
                  required
                  maxLength={5}
                  value={form.section}
                  onChange={(event) =>
                    setForm({ ...form, section: event.target.value.toUpperCase() })
                  }
                  placeholder="e.g. A"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm text-slate-700 sm:col-span-2">
                Assign Faculty *
                <select
                  required
                  value={form.facultyId}
                  onChange={(event) =>
                    setForm({ ...form, facultyId: event.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="">Select Faculty Member</option>
                  {faculty.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} - {member.designation}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-slate-700">
                Semester *
                <select
                  value={form.semester}
                  onChange={(event) =>
                    setForm({ ...form, semester: event.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="Spring">Spring</option>
                  <option value="Summer">Summer</option>
                  <option value="Fall">Fall</option>
                </select>
              </label>

              <label className="text-sm text-slate-700">
                Academic Year *
                <input
                  required
                  type="number"
                  min="2020"
                  max="2100"
                  value={form.academicYear}
                  onChange={(event) =>
                    setForm({ ...form, academicYear: event.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm text-slate-700">
                Student Capacity *
                <input
                  required
                  type="number"
                  min="1"
                  max="200"
                  value={form.capacity}
                  onChange={(event) =>
                    setForm({ ...form, capacity: event.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm text-slate-700">
                Class Schedule *
                <input
                  required
                  value={form.schedule}
                  onChange={(event) =>
                    setForm({ ...form, schedule: event.target.value })
                  }
                  placeholder="e.g. Sun, Tue · 10:00 AM"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm text-slate-700 sm:col-span-2">
                Assignment Status
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status: event.target.value as Assignment["status"],
                    })
                  }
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
                {editing ? "Save Changes" : "Create Assignment"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
