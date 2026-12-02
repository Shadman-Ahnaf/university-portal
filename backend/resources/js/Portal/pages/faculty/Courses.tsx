
import { useState } from "react";
import { BookOpen, Users, Clock, MapPin, Search } from "lucide-react";

interface Course {
  code: string;
  name: string;
  section: string;
  semester: string;
  students: number;
  schedule: string;
  room: string;
  credits: number;
}

const courses: Course[] = [
  {
    code: "CSE 221",
    name: "Data Structures",
    section: "A",
    semester: "Fall 2026",
    students: 35,
    schedule: "Sunday, Tuesday · 10:00 AM - 11:30 AM",
    room: "Room 402",
    credits: 3,
  },
  {
    code: "CSE 231",
    name: "Database Management Systems",
    section: "B",
    semester: "Fall 2026",
    students: 32,
    schedule: "Monday, Wednesday · 11:30 AM - 1:00 PM",
    room: "Room 305",
    credits: 3,
  },
  {
    code: "CSE 311",
    name: "Operating Systems",
    section: "A",
    semester: "Fall 2026",
    students: 29,
    schedule: "Sunday, Tuesday · 1:30 PM - 3:00 PM",
    room: "Lab 2",
    credits: 3,
  },
];

export default function FacultyCourses() {
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    `${course.code} ${course.name} ${course.section}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="w-full min-w-0 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Courses</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Assigned Courses</p>
            <BookOpen className="text-blue-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {courses.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Students</p>
            <Users className="text-blue-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {courses.reduce((total, course) => total + course.students, 0)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Current Semester</p>
            <Clock className="text-blue-600" size={21} />
          </div>
          <p className="mt-3 text-xl font-bold text-slate-800">Fall 2026</p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-slate-800">Assigned Courses</h2>

          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredCourses.map((course) => (
            <div
              key={course.code}
              className="rounded-lg border border-slate-200 p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-700">
                    {course.code} · Section {course.section}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-800">
                    {course.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {course.semester} · {course.credits} Credits
                  </p>
                </div>

                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                  {course.students} Students
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 text-sm text-slate-600 sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <Clock size={17} className="mt-0.5 shrink-0 text-slate-400" />
                  <span>{course.schedule}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={17} className="shrink-0 text-slate-400" />
                  <span>{course.room}</span>
                </div>
              </div>
            </div>
          ))}

          {filteredCourses.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching courses found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
