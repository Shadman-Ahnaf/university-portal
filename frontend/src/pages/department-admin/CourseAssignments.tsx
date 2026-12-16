
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  BookOpen,
  ClipboardList,
  RefreshCw,
  CalendarDays,
  Clock,
} from "lucide-react";

interface Faculty {
  id: number;
  faculty_number: string | null;
  name: string | null;
  email: string | null;
  designation: string | null;
}

interface Course {
  id: number | null;
  code: string | null;
  title: string | null;
  credits: number | null;
}

interface Semester {
  id: number | null;
  name: string | null;
  term_number: number | null;
  academic_year: string | null;
}

interface Schedule {
  day: string;
  start_time: string;
  end_time: string;
  room: string | null;
}

interface Assignment {
  id: number;
  course: Course;
  section: string;
  assigned_faculty: Faculty[];
  semester: Semester;
  capacity: number;
  enrolled_students: number;
  schedule: Schedule[];
  room: string | null;
  status: string;
  offering_status: string | null;
}

interface Department {
  id: number;
  name: string;
  code: string;
}

interface Statistics {
  total_sections: number;
  assigned_sections: number;
  total_enrolled_students: number;
  total_capacity: number;
}

interface ApiResponse {
  department: Department;
  statistics: Statistics;
  assignments: Assignment[];
}

const emptyStatistics: Statistics = {
  total_sections: 0,
  assigned_sections: 0,
  total_enrolled_students: 0,
  total_capacity: 0,
};

function formatTime(time: string) {
  if (!time) return "";

  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const suffix = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${formattedHour}:${minutes} ${suffix}`;
}

function getStatusStyle(status: string) {
  switch (status.toLowerCase()) {
    case "active":
    case "open":
    case "published":
      return "bg-emerald-50 text-emerald-700";

    case "full":
    case "closed":
      return "bg-red-50 text-red-700";

    case "inactive":
    case "cancelled":
      return "bg-slate-100 text-slate-600";

    default:
      return "bg-amber-50 text-amber-700";
  }
}

export default function CourseAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [department, setDepartment] = useState<Department | null>(null);
  const [statistics, setStatistics] =
    useState<Statistics>(emptyStatistics);

  const [search, setSearch] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAssignments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/department-admin/course-assignments",
        {
          method: "GET",
          credentials: "same-origin",
          headers: {
            Accept: "application/json",
            "X-Requested-With": "XMLHttpRequest",
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          response.status === 403
            ? "You are not authorized to view these assignments."
            : "Failed to load course assignments."
        );
      }

      const data: ApiResponse = await response.json();

      setDepartment(data.department);
      setAssignments(data.assignments ?? []);
      setStatistics(data.statistics ?? emptyStatistics);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading assignments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const semesterOptions = useMemo(() => {
    const semesters = assignments.map((item) => {
      const name = item.semester?.name ?? "Unknown Semester";
      const year = item.semester?.academic_year ?? "";
      return `${name} ${year}`.trim();
    });

    return [...new Set(semesters)].sort();
  }, [assignments]);

  const filteredAssignments = useMemo(() => {
    const query = search.toLowerCase().trim();

    return assignments.filter((assignment) => {
      const facultyNames = assignment.assigned_faculty
        .map((member) => member.name ?? "")
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query ||
        (assignment.course?.code ?? "").toLowerCase().includes(query) ||
        (assignment.course?.title ?? "").toLowerCase().includes(query) ||
        facultyNames.includes(query) ||
        assignment.section.toLowerCase().includes(query);

      const semesterName = `${
        assignment.semester?.name ?? "Unknown Semester"
      } ${assignment.semester?.academic_year ?? ""}`.trim();

      const matchesSemester =
        semesterFilter === "All" ||
        semesterName === semesterFilter;

      const matchesStatus =
        statusFilter === "All" ||
        assignment.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesSemester && matchesStatus;
    });
  }, [assignments, search, semesterFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Course & Section Assignments
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {department?.name ?? "Department Course Assignments"}
          </p>
        </div>

        <button
          onClick={fetchAssignments}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Sections</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {statistics.total_sections}
              </p>
            </div>
            <ClipboardList className="text-blue-700" size={25} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Assigned Sections</p>
              <p className="mt-2 text-2xl font-semibold text-emerald-700">
                {statistics.assigned_sections}
              </p>
            </div>
            <BookOpen className="text-emerald-700" size={25} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Enrolled Students</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {statistics.total_enrolled_students}
              </p>
            </div>
            <Users className="text-violet-700" size={25} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Capacity</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {statistics.total_capacity}
              </p>
            </div>
            <Users className="text-amber-600" size={25} />
          </div>
        </div>
      </div>

      {/* Assignment table */}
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
            {semesterOptions.map((semester) => (
              <option key={semester} value={semester}>
                {semester}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {error && (
          <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
            <button
              onClick={fetchAssignments}
              className="ml-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1250px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Course</th>
                <th className="px-5 py-4 font-medium">Section</th>
                <th className="px-5 py-4 font-medium">Assigned Faculty</th>
                <th className="px-5 py-4 font-medium">Semester</th>
                <th className="px-5 py-4 font-medium">Capacity</th>
                <th className="px-5 py-4 font-medium">Enrolled</th>
                <th className="px-5 py-4 font-medium">Schedule</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    Loading course assignments...
                  </td>
                </tr>
              ) : filteredAssignments.length > 0 ? (
                filteredAssignments.map((assignment) => {
                  const availableSeats = Math.max(
                    0,
                    assignment.capacity - assignment.enrolled_students
                  );

                  const isFull = availableSeats === 0;
                  const isAlmostFull =
                    !isFull &&
                    assignment.enrolled_students / assignment.capacity >= 0.8;

                  return (
                    <tr key={assignment.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {assignment.course?.code ?? "N/A"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {assignment.course?.title ?? "Course title unavailable"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-md bg-blue-50 px-3 py-1 font-medium text-blue-700">
                          {assignment.section}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {assignment.assigned_faculty.length > 0 ? (
                          assignment.assigned_faculty.map((member) => (
                            <div key={member.id} className="mb-1 last:mb-0">
                              <p className="font-medium text-slate-700">
                                {member.name ?? "Name unavailable"}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {member.designation ?? "Faculty"}
                              </p>
                            </div>
                          ))
                        ) : (
                          <span className="text-xs text-amber-600">
                            Not assigned
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        <p>
                          {assignment.semester?.name ?? "N/A"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {assignment.semester?.academic_year ?? ""}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {assignment.capacity} students
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-700">
                          {assignment.enrolled_students} / {assignment.capacity}
                        </p>
                        <p
                          className={`mt-1 text-xs ${
                            isFull
                              ? "text-red-600"
                              : isAlmostFull
                              ? "text-amber-600"
                              : "text-emerald-600"
                          }`}
                        >
                          {isFull
                            ? "Full"
                            : `${availableSeats} seats available`}
                        </p>
                      </td>

                      <td className="max-w-[260px] px-5 py-4 text-slate-600">
                        {assignment.schedule.length > 0 ? (
                          <div className="space-y-2">
                            {assignment.schedule.map((item, index) => (
                              <div key={index}>
                                <p className="flex items-center gap-1.5 font-medium">
                                  <CalendarDays
                                    size={13}
                                    className="text-slate-400"
                                  />
                                  {item.day}
                                </p>
                                <p className="mt-1 flex items-center gap-1.5 text-xs">
                                  <Clock
                                    size={13}
                                    className="text-slate-400"
                                  />
                                  {formatTime(item.start_time)} -{" "}
                                  {formatTime(item.end_time)}
                                </p>
                                {item.room && (
                                  <p className="mt-1 text-xs text-slate-500">
                                    Room: {item.room}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Not scheduled
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                            assignment.status
                          )}`}
                        >
                          {assignment.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center">
                    <ClipboardList
                      size={32}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="font-medium text-slate-600">
                      No course assignments found.
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Course sections and faculty assignments created through
                      Course Offerings will appear here.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredAssignments.length} of {assignments.length} sections
        </div>
      </div>
    </div>
  );
}
