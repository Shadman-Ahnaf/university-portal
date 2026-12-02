
import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";

interface Student {
  id: string;
  name: string;
  program: string;
  course: string;
  section: string;
  email: string;
}

const students: Student[] = [
  {
    id: "2024-001",
    name: "Arafat Hossain",
    program: "BCSE",
    course: "CSE 221",
    section: "A",
    email: "arafat@example.com",
  },
  {
    id: "2024-002",
    name: "Nusrat Jahan",
    program: "BCSE",
    course: "CSE 221",
    section: "A",
    email: "nusrat@example.com",
  },
  {
    id: "2024-003",
    name: "Tanvir Ahmed",
    program: "BCSE",
    course: "CSE 231",
    section: "B",
    email: "tanvir@example.com",
  },
  {
    id: "2024-004",
    name: "Sadia Islam",
    program: "BCSE",
    course: "CSE 231",
    section: "B",
    email: "sadia@example.com",
  },
  {
    id: "2024-005",
    name: "Rakib Hasan",
    program: "BCSE",
    course: "CSE 311",
    section: "A",
    email: "rakib@example.com",
  },
  {
    id: "2024-006",
    name: "Farzana Akter",
    program: "BCSE",
    course: "CSE 311",
    section: "A",
    email: "farzana@example.com",
  },
];

const courseOptions = ["All Courses", "CSE 221", "CSE 231", "CSE 311"];

export default function FacultyStudents() {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All Courses");

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesCourse =
        selectedCourse === "All Courses" ||
        student.course === selectedCourse;

      const matchesSearch = [
        student.id,
        student.name,
        student.program,
        student.email,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCourse && matchesSearch;
    });
  }, [search, selectedCourse]);

  return (
    <div className="w-full min-w-0 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Students</h1>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Enrolled Students</p>
            <p className="mt-2 text-2xl font-bold text-slate-800">
              {students.length}
            </p>
          </div>
          <div className="rounded-lg bg-blue-50 p-3">
            <Users size={24} className="text-blue-600" />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-slate-800">Student List</h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative w-full sm:w-64">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
                className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              {courseOptions.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Student ID</th>
                <th className="px-4 py-3 font-semibold">Student Name</th>
                <th className="px-4 py-3 font-semibold">Program</th>
                <th className="px-4 py-3 font-semibold">Course</th>
                <th className="px-4 py-3 font-semibold">Section</th>
                <th className="px-4 py-3 font-semibold">Email</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="text-slate-700">
                  <td className="whitespace-nowrap px-4 py-3 font-medium">
                    {student.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {student.name}
                  </td>
                  <td className="px-4 py-3">{student.program}</td>
                  <td className="px-4 py-3">{student.course}</td>
                  <td className="px-4 py-3">{student.section}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {student.email}
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-slate-500"
                  >
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Showing {filteredStudents.length} of {students.length} students
        </p>
      </div>
    </div>
  );
}
