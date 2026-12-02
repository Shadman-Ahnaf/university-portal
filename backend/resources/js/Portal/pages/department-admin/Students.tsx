
import { useMemo, useState } from "react";
import { Search, Filter, Eye, GraduationCap } from "lucide-react";

interface Student {
  id: string;
  name: string;
  email: string;
  program: string;
  admissionTerm: string;
  status: "Active" | "Inactive";
}

const initialStudents: Student[] = [
  {
    id: "26103001",
    name: "Rahim Ahmed",
    email: "rahim.ahmed@example.com",
    program: "BCSE",
    admissionTerm: "Fall 2026",
    status: "Active",
  },
  {
    id: "26103002",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@example.com",
    program: "BCSE",
    admissionTerm: "Fall 2026",
    status: "Active",
  },
  {
    id: "25103003",
    name: "Tanvir Hasan",
    email: "tanvir.hasan@example.com",
    program: "BCSE",
    admissionTerm: "Spring 2025",
    status: "Inactive",
  },
  {
    id: "25103004",
    name: "Sadia Islam",
    email: "sadia.islam@example.com",
    program: "BCSE",
    admissionTerm: "Spring 2025",
    status: "Active",
  },
  {
    id: "24103005",
    name: "Fahim Rahman",
    email: "fahim.rahman@example.com",
    program: "BCSE",
    admissionTerm: "Fall 2024",
    status: "Active",
  },
];

export default function DepartmentStudents() {
  const [students] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.id.toLowerCase().includes(search.toLowerCase()) ||
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Student Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Computer Science & Engineering
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700">
          <GraduationCap size={18} />
          {students.length} Students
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
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student ID, name or email"
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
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
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {student.id}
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
                    {student.admissionTerm}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        student.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button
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
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Student Details
              </h2>
              <button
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
                  {selectedStudent.id}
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
                  {selectedStudent.program}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Admission Term</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedStudent.admissionTerm}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Status</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedStudent.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
