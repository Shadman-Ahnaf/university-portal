
import { useEffect, useMemo, useState } from "react";
import { Search, Filter, Eye, GraduationCap, RefreshCw } from "lucide-react";

interface Student {
  id: number;
  student_number: string;
  name: string;
  email: string;
  program: string;
  program_name: string;
  admission_term: string;
  status: string;
}

interface Department {
  id: number;
  name: string;
  code: string;
}

interface StudentResponse {
  department: Department;
  students: Student[];
  total_students: number;
}

const API = "/department-admin/students";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]";

async function fetchStudents(): Promise<StudentResponse> {
  const response = await fetch(API, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
    credentials: "same-origin",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || `Unable to load students (${response.status}).`
    );
  }

  return data as StudentResponse;
}

function StatusBadge({ status }: { status: string }) {
  const isActive = status.toLowerCase() === "active";

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
        isActive
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

export default function DepartmentStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [department, setDepartment] = useState<Department | null>(null);
  const [totalStudents, setTotalStudents] = useState(0);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      setLoading(true);
      setError("");

      const data = await fetchStudents();

      setStudents(data.students);
      setDepartment(data.department);
      setTotalStudents(data.total_students);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        student.student_number.toLowerCase().includes(searchTerm) ||
        student.name.toLowerCase().includes(searchTerm) ||
        student.email.toLowerCase().includes(searchTerm);

      const matchesStatus =
        statusFilter === "All" ||
        student.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Student Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {department
              ? `${department.name} (${department.code})`
              : "Loading department..."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700">
            <GraduationCap size={18} />
            {loading ? "Loading..." : `${totalStudents} Students`}
          </div>

          <button
            type="button"
            onClick={loadStudents}
            disabled={loading}
            className="rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            title="Refresh students"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>{error}</p>

          <button
            type="button"
            onClick={loadStudents}
            className="shrink-0 font-medium underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Students Table */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student ID, name or email"
              className={`${inputClass} pl-10`}
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-500" />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Student ID</th>
                <th className="px-5 py-4 font-medium">Student Name</th>
                <th className="px-5 py-4 font-medium">Program</th>
                <th className="px-5 py-4 font-medium">Admission Term</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-center font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    Loading students...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    Unable to load student records.
                  </td>
                </tr>
              ) : (
                <>
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-medium text-slate-700">
                        {student.student_number}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {student.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {student.program}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {student.admission_term}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={student.status} />
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedStudent(student)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-10 text-center text-slate-500"
                      >
                        No students found.
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredStudents.length} of {totalStudents} students
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Student Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Student Name</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedStudent.name}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Student ID</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedStudent.student_number}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Email</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedStudent.email}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Program</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedStudent.program_name}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Admission Term</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedStudent.admission_term}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Status</p>
                <div className="mt-1">
                  <StatusBadge status={selectedStudent.status} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
