
import { useMemo, useState } from "react";
import { ClipboardList, CheckCircle2, LockKeyhole } from "lucide-react";

interface Student {
  id: string;
  name: string;
  grade: string;
}

interface Course {
  code: string;
  name: string;
  section: string;
  students: Student[];
}

const initialCourses: Course[] = [
  {
    code: "CSE 221",
    name: "Data Structures",
    section: "A",
    students: [
      { id: "2024-001", name: "Arafat Hossain", grade: "" },
      { id: "2024-002", name: "Nusrat Jahan", grade: "" },
      { id: "2024-007", name: "Sakib Rahman", grade: "" },
    ],
  },
  {
    code: "CSE 231",
    name: "Database Management Systems",
    section: "B",
    students: [
      { id: "2024-003", name: "Tanvir Ahmed", grade: "" },
      { id: "2024-004", name: "Sadia Islam", grade: "" },
      { id: "2024-008", name: "Mehedi Hasan", grade: "" },
    ],
  },
  {
    code: "CSE 311",
    name: "Operating Systems",
    section: "A",
    students: [
      { id: "2024-005", name: "Rakib Hasan", grade: "" },
      { id: "2024-006", name: "Farzana Akter", grade: "" },
      { id: "2024-009", name: "Nabila Islam", grade: "" },
    ],
  },
];

const gradeOptions = [
  "A+",
  "A",
  "A-",
  "B+",
  "B",
  "B-",
  "C+",
  "C",
  "D",
  "F",
];

export default function FacultyResults() {
  const [courses, setCourses] = useState(initialCourses);
  const [selectedCourse, setSelectedCourse] = useState("CSE 221");
  const [submittedCourses, setSubmittedCourses] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const activeCourse = courses.find(
    (course) => course.code === selectedCourse
  );

  const isSubmitted = submittedCourses.includes(selectedCourse);

  const gradedCount = useMemo(
    () => activeCourse?.students.filter((student) => student.grade).length ?? 0,
    [activeCourse]
  );

  const updateGrade = (studentId: string, grade: string) => {
    setCourses((previous) =>
      previous.map((course) =>
        course.code === selectedCourse
          ? {
              ...course,
              students: course.students.map((student) =>
                student.id === studentId ? { ...student, grade } : student
              ),
            }
          : course
      )
    );
    setMessage("");
  };

  const handleSubmit = () => {
    if (!activeCourse) return;

    if (activeCourse.students.some((student) => !student.grade)) {
      setMessage("Please assign a final grade to every student before submitting.");
      return;
    }

    setSubmittedCourses((previous) => [...previous, selectedCourse]);
    setMessage("Final grades submitted successfully for Super Admin review.");
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Result Submission
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Assigned Courses</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">
            {courses.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Submitted</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {submittedCourses.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Pending Submission</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {courses.length - submittedCourses.length}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Select Course and Section
          </label>
          <select
            value={selectedCourse}
            onChange={(e) => {
              setSelectedCourse(e.target.value);
              setMessage("");
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-md"
          >
            {courses.map((course) => (
              <option key={course.code} value={course.code}>
                {course.code} - {course.name} (Section {course.section})
              </option>
            ))}
          </select>
        </div>

        {activeCourse && (
          <>
            <div className="mb-5 flex flex-col gap-3 rounded-lg bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-slate-800">
                  {activeCourse.code} - {activeCourse.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Section {activeCourse.section} · Fall 2026
                </p>
              </div>

              <div className="text-sm text-slate-600">
                Grades assigned:{" "}
                <span className="font-semibold text-slate-800">
                  {gradedCount}/{activeCourse.students.length}
                </span>
              </div>
            </div>

            <div className="mb-4 flex items-center gap-2">
              <ClipboardList size={19} className="text-blue-600" />
              <h3 className="font-semibold text-slate-800">
                Student Final Grades
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Student ID</th>
                    <th className="px-4 py-3 font-semibold">Student Name</th>
                    <th className="px-4 py-3 font-semibold">Final Grade</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {activeCourse.students.map((student) => (
                    <tr key={student.id}>
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-700">
                        {student.id}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                        {student.name}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={student.grade}
                          disabled={isSubmitted}
                          onChange={(e) =>
                            updateGrade(student.id, e.target.value)
                          }
                          className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-500"
                        >
                          <option value="">Select Grade</option>
                          {gradeOptions.map((grade) => (
                            <option key={grade} value={grade}>
                              {grade}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        {student.grade ? (
                          <span className="text-sm font-medium text-green-700">
                            Assigned
                          </span>
                        ) : (
                          <span className="text-sm text-amber-600">
                            Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {message && (
              <div
                className={`mt-4 rounded-lg px-4 py-3 text-sm ${
                  message.startsWith("Final grades")
                    ? "bg-green-50 text-green-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {message}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              {isSubmitted ? (
                <div className="flex items-center gap-2 text-sm font-medium text-green-700">
                  <LockKeyhole size={17} />
                  Submitted for Super Admin review
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  All students must have a final grade before submission.
                </p>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitted}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle2 size={17} />
                    Submitted
                  </>
                ) : (
                  "Submit Final Grades"
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
