
import { useMemo, useState } from "react";
import { Search, BookOpen, Users, Layers } from "lucide-react";

interface AcademicRecord {
  id: string;
  courseCode: string;
  courseTitle: string;
  section: string;
  faculty: string;
  semester: string;
  academicYear: string;
  credits: number;
  status: "Active" | "Completed" | "Upcoming";
}

const records: AcademicRecord[] = [
  {
    id: "1",
    courseCode: "CSE101",
    courseTitle: "Introduction to Computer Science",
    section: "A",
    faculty: "Dr. Mahmud Hasan",
    semester: "Fall",
    academicYear: "2026",
    credits: 3,
    status: "Active",
  },
  {
    id: "2",
    courseCode: "CSE101",
    courseTitle: "Introduction to Computer Science",
    section: "B",
    faculty: "Md. Arif Hossain",
    semester: "Fall",
    academicYear: "2026",
    credits: 3,
    status: "Active",
  },
  {
    id: "3",
    courseCode: "CSE102",
    courseTitle: "Structured Programming",
    section: "A",
    faculty: "Dr. Nusrat Karim",
    semester: "Fall",
    academicYear: "2026",
    credits: 3,
    status: "Active",
  },
  {
    id: "4",
    courseCode: "CSE201",
    courseTitle: "Data Structures",
    section: "A",
    faculty: "Sabbir Ahmed",
    semester: "Fall",
    academicYear: "2026",
    credits: 3,
    status: "Active",
  },
  {
    id: "5",
    courseCode: "CSE302",
    courseTitle: "Artificial Intelligence",
    section: "A",
    faculty: "Dr. Mahmud Hasan",
    semester: "Spring",
    academicYear: "2026",
    credits: 3,
    status: "Completed",
  },
  {
    id: "6",
    courseCode: "CSE401",
    courseTitle: "Project and Thesis",
    section: "A",
    faculty: "Dr. Nusrat Karim",
    semester: "Spring",
    academicYear: "2027",
    credits: 6,
    status: "Upcoming",
  },
];

export default function AcademicOverview() {
  const [semesterFilter, setSemesterFilter] = useState("Fall 2026");
  const [search, setSearch] = useState("");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSemester =
        semesterFilter === "All" ||
        `${record.semester} ${record.academicYear}` === semesterFilter;

      const query = search.toLowerCase();

      const matchesSearch =
        record.courseCode.toLowerCase().includes(query) ||
        record.courseTitle.toLowerCase().includes(query) ||
        record.faculty.toLowerCase().includes(query);

      return matchesSemester && matchesSearch;
    });
  }, [semesterFilter, search]);

  const totalSections = filteredRecords.length;
  const totalCourses = new Set(
    filteredRecords.map((record) => record.courseCode)
  ).size;
  const totalFaculty = new Set(
    filteredRecords.map((record) => record.faculty)
  ).size;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">
          Academic Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Computer Science & Engineering
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Courses Offered</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {totalCourses}
              </p>
            </div>
            <BookOpen className="text-blue-700" size={24} />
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
            <Layers className="text-violet-700" size={24} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Assigned Faculty</p>
              <p className="mt-2 text-2xl font-semibold text-slate-800">
                {totalFaculty}
              </p>
            </div>
            <Users className="text-emerald-700" size={24} />
          </div>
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
              placeholder="Search course or faculty"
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
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Course</th>
                <th className="px-5 py-4 font-medium">Section</th>
                <th className="px-5 py-4 font-medium">Credits</th>
                <th className="px-5 py-4 font-medium">Assigned Faculty</th>
                <th className="px-5 py-4 font-medium">Semester</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">
                      {record.courseCode}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {record.courseTitle}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {record.section}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {record.credits}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {record.faculty}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {record.semester} {record.academicYear}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        record.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : record.status === "Completed"
                            ? "bg-slate-100 text-slate-600"
                            : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    No academic records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredRecords.length} records
        </div>
      </div>
    </div>
  );
}
