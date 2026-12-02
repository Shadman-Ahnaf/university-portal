
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Building2,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  X,
  BookOpen,
} from "lucide-react";
import { Link } from "react-router-dom";
interface AcademicProgram {
  id: string;
  name: string;
  degree: string;
  duration: string;
}

interface Department {
  id: string;
  name: string;
  code: string;
  programs: AcademicProgram[];
}

const initialDepartments: Department[] = [
  {
    id: "DEP-001",
    name: "Computer Science and Engineering",
    code: "CSE",
    programs: [
      { id: "PRG-001", name: "Bachelor of Science in Computer Science and Engineering", degree: "BSc", duration: "4 Years" },
      { id: "PRG-002", name: "Master of Science in Computer Science and Engineering", degree: "MSc", duration: "2 Years" },
    ],
  },
  {
    id: "DEP-002",
    name: "Electrical and Electronic Engineering",
    code: "EEE",
    programs: [
      { id: "PRG-003", name: "Bachelor of Science in Electrical and Electronic Engineering", degree: "BSc", duration: "4 Years" },
      { id: "PRG-004", name: "Master of Science in Electrical and Electronic Engineering", degree: "MSc", duration: "2 Years" },
    ],
  },
  {
    id: "DEP-003",
    name: "Civil Engineering",
    code: "CE",
    programs: [
      { id: "PRG-005", name: "Bachelor of Science in Civil Engineering", degree: "BSc", duration: "4 Years" },
      { id: "PRG-006", name: "Master of Science in Civil Engineering", degree: "MSc", duration: "2 Years" },
    ],
  },
  {
    id: "DEP-004",
    name: "Mechanical Engineering",
    code: "ME",
    programs: [
      { id: "PRG-007", name: "Bachelor of Science in Mechanical Engineering", degree: "BSc", duration: "4 Years" },
      { id: "PRG-008", name: "Master of Science in Mechanical Engineering", degree: "MSc", duration: "2 Years" },
    ],
  },
  {
    id: "DEP-005",
    name: "Department of English",
    code: "ENG",
    programs: [
      { id: "PRG-009", name: "Bachelor of Arts in English", degree: "BA", duration: "4 Years" },
    ],
  },
  {
    id: "DEP-006",
    name: "Business Administration",
    code: "BBA",
    programs: [
      { id: "PRG-010", name: "Bachelor of Business Administration", degree: "BBA", duration: "4 Years" },
      { id: "PRG-011", name: "Master of Business Administration", degree: "MBA", duration: "2 Years" },
    ],
  },
  {
    id: "DEP-007",
    name: "Finance",
    code: "FIN",
    programs: [
      { id: "PRG-012", name: "Bachelor of Business Administration in Finance", degree: "BBA", duration: "4 Years" },
      { id: "PRG-013", name: "Master of Business Administration in Finance", degree: "MBA", duration: "2 Years" },
    ],
  },
  {
    id: "DEP-008",
    name: "Agriculture",
    code: "AGR",
    programs: [
      { id: "PRG-014", name: "Bachelor of Science in Agriculture", degree: "BSc", duration: "4 Years" },
    ],
  },
];

const degreeOptions = ["BSc", "MSc", "BBA", "MBA", "BA"];

export default function Departments() {
 const [departments, setDepartments] = useState<Department[]>(() => {
  const saved = JSON.parse(
    localStorage.getItem("portal-departments") || "[]"
  );

  return [...initialDepartments, ...saved];
});
  const [search, setSearch] = useState("");
  const [degreeFilter, setDegreeFilter] = useState("All Degrees");
  const [expandedDepartments, setExpandedDepartments] = useState<string[]>([
    "DEP-001",
    "DEP-006",
  ]);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);
  const [editingProgram, setEditingProgram] = useState<{
    departmentId: string;
    program: AcademicProgram;
  } | null>(null);

  const filteredDepartments = useMemo(() => {
    const query = search.toLowerCase().trim();

    return departments
      .map((department) => {
        const departmentMatches =
          department.name.toLowerCase().includes(query) ||
          department.code.toLowerCase().includes(query);

        const matchingPrograms = department.programs.filter((program) => {
          const matchesSearch =
            program.name.toLowerCase().includes(query) ||
            program.degree.toLowerCase().includes(query);

          const matchesDegree =
            degreeFilter === "All Degrees" ||
            program.degree === degreeFilter;

          return (matchesSearch || !query) && matchesDegree;
        });

        if (degreeFilter !== "All Degrees") {
          return matchingPrograms.length > 0
            ? { ...department, programs: matchingPrograms }
            : null;
        }

        if (!query || departmentMatches) {
          return department;
        }

        return matchingPrograms.length > 0
          ? { ...department, programs: matchingPrograms }
          : null;
      })
      .filter((department): department is Department => department !== null);
  }, [departments, search, degreeFilter]);

  const totalPrograms = departments.reduce(
    (total, department) => total + department.programs.length,
    0
  );

  const toggleDepartment = (id: string) => {
    setExpandedDepartments((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const handleDeleteDepartment = (department: Department) => {
    if (
      window.confirm(
        `Remove ${department.name} and all its associated programs?`
      )
    ) {
      setDepartments((current) =>
        current.filter((item) => item.id !== department.id)
      );
    }
  };

  const handleDeleteProgram = (
    departmentId: string,
    program: AcademicProgram
  ) => {
    if (window.confirm(`Remove the program "${program.name}"?`)) {
      setDepartments((current) =>
        current.map((department) =>
          department.id === departmentId
            ? {
                ...department,
                programs: department.programs.filter(
                  (item) => item.id !== program.id
                ),
              }
            : department
        )
      );
    }
  };

  const saveDepartment = () => {
    if (!editingDepartment || !editingDepartment.name.trim()) return;

    setDepartments((current) =>
      current.map((department) =>
        department.id === editingDepartment.id
          ? editingDepartment
          : department
      )
    );

    setEditingDepartment(null);
  };

  const saveProgram = () => {
    if (!editingProgram || !editingProgram.program.name.trim()) return;

    setDepartments((current) =>
      current.map((department) =>
        department.id === editingProgram.departmentId
          ? {
              ...department,
              programs: department.programs.map((program) =>
                program.id === editingProgram.program.id
                  ? editingProgram.program
                  : program
              ),
            }
          : department
      )
    );

    setEditingProgram(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Departments & Programs
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage academic departments and the programs offered by each department.
          </p>
        </div>
<Link
  to="/admin/departments/add"
  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#126b79]"
>
  <Plus size={18} />
  Add Department / Program
</Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Departments</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {departments.length}
              </p>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Building2 size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Academic Programs</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {totalPrograms}
              </p>
            </div>
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <BookOpen size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Degree Types</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {new Set(
                  departments.flatMap((department) =>
                    department.programs.map((program) => program.degree)
                  )
                ).size}
              </p>
            </div>
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <GraduationCap size={23} />
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search departments or programs..."
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
            />
          </div>

          <select
            value={degreeFilter}
            onChange={(event) => setDegreeFilter(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#167D8D]"
          >
            <option>All Degrees</option>
            {degreeOptions.map((degree) => (
              <option key={degree}>{degree}</option>
            ))}
          </select>
        </div>

        <div className="divide-y divide-slate-200">
          {filteredDepartments.map((department) => {
            const isExpanded = expandedDepartments.includes(department.id);

            return (
              <div key={department.id}>
                <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <button
                    type="button"
                    onClick={() => toggleDepartment(department.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Building2 size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-bold text-slate-800">
                          {department.name}
                        </h2>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                          {department.code}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {department.programs.length} program(s)
                      </p>
                    </div>

                    {isExpanded ? (
                      <ChevronUp size={18} className="shrink-0 text-slate-400" />
                    ) : (
                      <ChevronDown size={18} className="shrink-0 text-slate-400" />
                    )}
                  </button>

                  <div className="flex items-center gap-2 pl-14 sm:pl-0">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingDepartment({ ...department })
                      }
                      title="Edit department"
                      className="rounded-lg p-2 text-blue-700 hover:bg-blue-50"
                    >
                      <Pencil size={17} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDepartment(department)}
                      title="Remove department"
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="bg-slate-50/80 px-4 pb-4 sm:px-5">
                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          Academic Programs
                        </p>
                        <span className="text-xs text-slate-400">
                          {department.programs.length} listed
                        </span>
                      </div>

                      {department.programs.length > 0 ? (
                        <div className="divide-y divide-slate-100">
                          {department.programs.map((program) => (
                            <div
                              key={program.id}
                              className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                            >
                              <div className="flex min-w-0 items-start gap-3">
                                <div className="mt-0.5 rounded-lg bg-teal-50 p-2 text-teal-700">
                                  <GraduationCap size={18} />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-slate-800">
                                    {program.name}
                                  </p>
                                  <div className="mt-1 flex flex-wrap items-center gap-2">
                                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                                      {program.degree}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                      {program.duration}
                                    </span>
                                    <span className="text-xs text-slate-400">
                                      {program.id}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 pl-11 sm:pl-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditingProgram({
                                      departmentId: department.id,
                                      program: { ...program },
                                    })
                                  }
                                  title="Edit program"
                                  className="rounded-lg p-2 text-blue-700 hover:bg-blue-50"
                                >
                                  <Pencil size={16} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteProgram(department.id, program)
                                  }
                                  title="Remove program"
                                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="px-4 py-6 text-center text-sm text-slate-500">
                          No programs are currently listed.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredDepartments.length === 0 && (
            <div className="px-5 py-12 text-center">
              <Building2 className="mx-auto mb-3 text-slate-300" size={30} />
              <p className="text-sm font-medium text-slate-600">
                No departments or programs found
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try changing your search or degree filter.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredDepartments.length} of {departments.length} departments
        </div>
      </section>

      {editingDepartment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-bold text-slate-900">Edit Department</h2>
              <button
                type="button"
                onClick={() => setEditingDepartment(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Department Name
                </span>
                <input
                  value={editingDepartment.name}
                  onChange={(event) =>
                    setEditingDepartment({
                      ...editingDepartment,
                      name: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Department Code
                </span>
                <input
                  value={editingDepartment.code}
                  onChange={(event) =>
                    setEditingDepartment({
                      ...editingDepartment,
                      code: event.target.value.toUpperCase(),
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm uppercase outline-none focus:border-[#167D8D]"
                />
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">
              <button
                type="button"
                onClick={() => setEditingDepartment(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveDepartment}
                disabled={!editingDepartment.name.trim() || !editingDepartment.code.trim()}
                className="rounded-lg bg-[#167D8D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#126b79] disabled:opacity-50"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {editingProgram && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-bold text-slate-900">Edit Program</h2>
              <button
                type="button"
                onClick={() => setEditingProgram(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Program Name
                </span>
                <input
                  value={editingProgram.program.name}
                  onChange={(event) =>
                    setEditingProgram({
                      ...editingProgram,
                      program: {
                        ...editingProgram.program,
                        name: event.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Degree
                </span>
                <select
                  value={editingProgram.program.degree}
                  onChange={(event) =>
                    setEditingProgram({
                      ...editingProgram,
                      program: {
                        ...editingProgram.program,
                        degree: event.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                >
                  {degreeOptions.map((degree) => (
                    <option key={degree}>{degree}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Duration
                </span>
                <input
                  value={editingProgram.program.duration}
                  onChange={(event) =>
                    setEditingProgram({
                      ...editingProgram,
                      program: {
                        ...editingProgram.program,
                        duration: event.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                />
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">
              <button
                type="button"
                onClick={() => setEditingProgram(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveProgram}
                disabled={!editingProgram.program.name.trim()}
                className="rounded-lg bg-[#167D8D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#126b79] disabled:opacity-50"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
