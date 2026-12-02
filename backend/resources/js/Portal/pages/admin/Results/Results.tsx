
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Eye,
  CheckCircle2,
  Clock3,
  RotateCcw,
  FileText,
  Users,
  GraduationCap,
  X,
  Send,
  AlertCircle,
  BookOpen,
} from "lucide-react";

type ResultStatus = "Pending Review" | "Published" | "Returned";

interface StudentResult {
  studentId: string;
  studentName: string;
  attendance: number;
  totalMarks: number;
  letterGrade: string;
  gradePoint: number;
}

interface ResultSubmission {
  id: string;
  courseCode: string;
  courseTitle: string;
  section: string;
  department: string;
  semester: string;
  academicYear: string;
  instructor: string;
  submittedAt: string;
  status: ResultStatus;
  students: StudentResult[];
  returnReason?: string;
  publishedAt?: string;
}

const STORAGE_KEY = "portal-result-submissions";

const demoSubmissions: ResultSubmission[] = [
  {
    id: "RES-2026-001",
    courseCode: "CSE 301",
    courseTitle: "Database Management Systems",
    section: "A",
    department: "Computer Science and Engineering",
    semester: "Fall",
    academicYear: "2026",
    instructor: "Dr. Rahman",
    submittedAt: "2026-11-24",
    status: "Pending Review",
    students: [
      { studentId: "22103001", studentName: "Shadman Ahnaf", attendance: 95, totalMarks: 88, letterGrade: "A", gradePoint: 3.75 },
      { studentId: "22103002", studentName: "Nusrat Jahan", attendance: 92, totalMarks: 82, letterGrade: "A-", gradePoint: 3.50 },
      { studentId: "22103003", studentName: "Sabbir Hossain", attendance: 88, totalMarks: 76, letterGrade: "B+", gradePoint: 3.25 },
      { studentId: "22103004", studentName: "Tanvir Ahmed", attendance: 90, totalMarks: 68, letterGrade: "B", gradePoint: 3.00 },
    ],
  },
  {
    id: "RES-2026-002",
    courseCode: "CSE 305",
    courseTitle: "Software Engineering",
    section: "B",
    department: "Computer Science and Engineering",
    semester: "Fall",
    academicYear: "2026",
    instructor: "Mr. Hasan",
    submittedAt: "2026-11-23",
    status: "Pending Review",
    students: [
      { studentId: "22103005", studentName: "Fahim Rahman", attendance: 90, totalMarks: 85, letterGrade: "A", gradePoint: 3.75 },
      { studentId: "22103006", studentName: "Maliha Islam", attendance: 94, totalMarks: 91, letterGrade: "A+", gradePoint: 4.00 },
      { studentId: "22103007", studentName: "Rakib Hasan", attendance: 86, totalMarks: 72, letterGrade: "B+", gradePoint: 3.25 },
    ],
  },
  {
    id: "RES-2026-003",
    courseCode: "MAT 201",
    courseTitle: "Engineering Mathematics",
    section: "A",
    department: "Mathematics",
    semester: "Fall",
    academicYear: "2026",
    instructor: "Dr. Karim",
    submittedAt: "2026-11-20",
    status: "Published",
    publishedAt: "2026-11-22",
    students: [
      { studentId: "22103008", studentName: "Arif Hossain", attendance: 92, totalMarks: 79, letterGrade: "B+", gradePoint: 3.25 },
      { studentId: "22103009", studentName: "Sadia Akter", attendance: 96, totalMarks: 89, letterGrade: "A", gradePoint: 3.75 },
    ],
  },
];

const statusStyles: Record<ResultStatus, string> = {
  "Pending Review": "bg-amber-50 text-amber-700 border-amber-200",
  Published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Returned: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function Results() {
  const [submissions, setSubmissions] = useState<ResultSubmission[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : demoSubmissions;
  });

  const [selected, setSelected] = useState<ResultSubmission | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [returnReason, setReturnReason] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
  }, [submissions]);

  const counts = useMemo(
    () => ({
      total: submissions.length,
      pending: submissions.filter((item) => item.status === "Pending Review").length,
      published: submissions.filter((item) => item.status === "Published").length,
      returned: submissions.filter((item) => item.status === "Returned").length,
    }),
    [submissions]
  );

  const filteredSubmissions = submissions.filter((item) => {
    const matchesSearch = [
      item.courseCode,
      item.courseTitle,
      item.instructor,
      item.department,
      item.id,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter = filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateSubmission = (
    id: string,
    updates: Partial<ResultSubmission>
  ) => {
    setSubmissions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const publishResult = () => {
    if (!selected) return;

    const hasInvalidGrades = selected.students.some(
      (student) =>
        !student.studentId ||
        student.totalMarks < 0 ||
        student.totalMarks > 100 ||
        student.gradePoint < 0 ||
        student.gradePoint > 4
    );

    if (selected.students.length === 0 || hasInvalidGrades) {
      window.alert("This submission contains invalid or incomplete records.");
      return;
    }

    if (
      !window.confirm(
        `Publish the results for ${selected.courseCode} - Section ${selected.section}? Students will be able to view their results.`
      )
    ) {
      return;
    }

    updateSubmission(selected.id, {
      status: "Published",
      publishedAt: new Date().toISOString().slice(0, 10),
      returnReason: undefined,
    });

    setSelected(null);
  };

  const returnResult = () => {
    if (!selected || !returnReason.trim()) {
      window.alert("Please provide a reason for returning this submission.");
      return;
    }

    updateSubmission(selected.id, {
      status: "Returned",
      returnReason: returnReason.trim(),
    });

    setSelected(null);
    setReturnReason("");
  };

  const openSubmission = (submission: ResultSubmission) => {
    setSelected(submission);
    setReturnReason("");
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Result Management</h1>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
          <GraduationCap size={17} />
          Super Admin
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard
          label="Total Submissions"
          value={counts.total}
          icon={<FileText size={20} />}
          color="blue"
        />
        <StatCard
          label="Pending Review"
          value={counts.pending}
          icon={<Clock3 size={20} />}
          color="amber"
        />
        <StatCard
          label="Published Results"
          value={counts.published}
          icon={<CheckCircle2 size={20} />}
          color="emerald"
        />
        <StatCard
          label="Returned"
          value={counts.returned}
          icon={<RotateCcw size={20} />}
          color="rose"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Course Result Submissions
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Review instructor submissions and manage official publication.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search course or instructor"
                className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Published">Published</option>
              <option value="Returned">Returned</option>
            </select>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Course</th>
                <th className="px-5 py-3 font-semibold">Instructor</th>
                <th className="px-5 py-3 font-semibold">Semester</th>
                <th className="px-5 py-3 font-semibold">Students</th>
                <th className="px-5 py-3 font-semibold">Submitted</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSubmissions.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{item.courseCode}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.courseTitle}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Section {item.section}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-700">{item.instructor}</td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.semester} {item.academicYear}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={15} />
                      {item.students.length}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{item.submittedAt}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => openSubmission(item)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={15} />
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 p-3 md:hidden">
          {filteredSubmissions.map((item) => (
            <div key={item.id} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-800">{item.courseCode}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.courseTitle}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-slate-600">
                <p>Instructor: {item.instructor}</p>
                <p>Section: {item.section}</p>
                <p>Semester: {item.semester} {item.academicYear}</p>
                <p>Students: {item.students.length}</p>
              </div>
              <button
                onClick={() => openSubmission(item)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 py-2.5 text-sm font-semibold text-blue-700"
              >
                <Eye size={16} />
                Review Submission
              </button>
            </div>
          ))}
        </div>

        {filteredSubmissions.length === 0 && (
          <div className="px-5 py-12 text-center">
            <FileText size={28} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-medium text-slate-600">
              No result submissions found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try changing your search or status filter.
            </p>
          </div>
        )}

        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          Showing {filteredSubmissions.length} of {submissions.length} submissions
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 sm:p-6">
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 p-4 sm:p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Result Submission Review
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selected.id} · Submitted {selected.submittedAt}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close review"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
              <div className="grid grid-cols-2 gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-4">
                <Info label="Course" value={selected.courseCode} />
                <Info label="Section" value={selected.section} />
                <Info label="Instructor" value={selected.instructor} />
                <Info
                  label="Semester"
                  value={`${selected.semester} ${selected.academicYear}`}
                />
                <Info
                  label="Department"
                  value={selected.department}
                  className="col-span-2 sm:col-span-4"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-800">Submitted Student Grades</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {selected.students.length} student records received from the instructor.
                  </p>
                </div>
                <StatusBadge status={selected.status} />
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      <th className="px-3 py-3 font-semibold">Student ID</th>
                      <th className="px-3 py-3 font-semibold">Student Name</th>
                      <th className="px-3 py-3 text-center font-semibold">Attendance</th>
                      <th className="px-3 py-3 text-center font-semibold">Marks</th>
                      <th className="px-3 py-3 text-center font-semibold">Grade</th>
                      <th className="px-3 py-3 text-center font-semibold">Point</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selected.students.map((student) => (
                      <tr key={student.studentId}>
                        <td className="px-3 py-3 text-slate-600">{student.studentId}</td>
                        <td className="px-3 py-3 font-medium text-slate-800">
                          {student.studentName}
                        </td>
                        <td className="px-3 py-3 text-center text-slate-600">
                          {student.attendance}%
                        </td>
                        <td className="px-3 py-3 text-center text-slate-600">
                          {student.totalMarks}/100
                        </td>
                        <td className="px-3 py-3 text-center font-semibold text-slate-800">
                          {student.letterGrade}
                        </td>
                        <td className="px-3 py-3 text-center text-slate-600">
                          {student.gradePoint.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {selected.status === "Returned" && selected.returnReason && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 p-3">
                  <p className="text-xs font-semibold text-rose-700">
                    Previous return reason
                  </p>
                  <p className="mt-1 text-sm text-rose-800">
                    {selected.returnReason}
                  </p>
                </div>
              )}

              {selected.status === "Published" ? (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                  <CheckCircle2 size={18} />
                  Published on {selected.publishedAt}. This result is available to students.
                </div>
              ) : (
                <>
                  <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-3">
                    <div className="flex gap-2">
                      <AlertCircle size={17} className="mt-0.5 shrink-0 text-blue-700" />
                      <p className="text-xs leading-5 text-blue-800">
                        Review the student roster, marks, and grades before publication.
                        Publishing makes the result officially visible to the enrolled students.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Return reason (required only when returning)
                    </label>
                    <textarea
                      value={returnReason}
                      onChange={(event) => setReturnReason(event.target.value)}
                      rows={2}
                      placeholder="Explain what needs to be corrected..."
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                </>
              )}
            </div>

            {selected.status !== "Published" && (
              <div className="flex flex-col-reverse gap-2 border-t border-slate-200 p-4 sm:flex-row sm:justify-between sm:p-5">
                <button
                  onClick={returnResult}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-50"
                >
                  <RotateCcw size={16} />
                  Return to Instructor
                </button>
                <button
                  onClick={publishResult}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <Send size={16} />
                  Publish Result
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: "blue" | "amber" | "emerald" | "rose";
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">{label}</p>
        <div className={`rounded-lg p-2 ${styles[color]}`}>{icon}</div>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: ResultStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

function Info({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-[11px] font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}
