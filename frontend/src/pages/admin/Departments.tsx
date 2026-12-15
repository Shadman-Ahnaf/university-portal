
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  GraduationCap,
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  Pencil,
  Power,
  X,
  BookOpen,
  Layers3,
  Loader2,
} from "lucide-react";

interface Program {
  id: number;
  department_id: number;
  name: string;
  code: string;
  degree_level: string;
  duration_semesters: number;
  total_credit_required: number;
  is_active: boolean;
}

interface Department {
  id: number;
  name: string;
  code: string;
  description: string | null;
  is_active: boolean;
  programs: Program[];
}

interface DepartmentForm {
  name: string;
  code: string;
  description: string;
}

interface ProgramForm {
  name: string;
  code: string;
  degree_level: string;
  duration_semesters: string;
  total_credit_required: string;
}

const emptyDepartmentForm: DepartmentForm = {
  name: "",
  code: "",
  description: "",
};

const emptyProgramForm: ProgramForm = {
  name: "",
  code: "",
  degree_level: "Bachelor",
  duration_semesters: "8",
  total_credit_required: "120",
};

function getCookie(name: string): string | null {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.split("=")[1]) : null;
}

async function apiRequest(url: string, method = "GET", body?: object) {
  const xsrfToken = getCookie("XSRF-TOKEN");

  const response = await fetch(url, {
    method,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(xsrfToken ? { "X-XSRF-TOKEN": xsrfToken } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const validationErrors = data.errors
      ? Object.values(data.errors).flat().join("\n")
      : null;

    throw new Error(
      validationErrors || data.message || "Something went wrong."
    );
  }

  return data;
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-[#102E46]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
      />
    </label>
  );
}

export default function Departments() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [degreeFilter, setDegreeFilter] = useState("All");
  const [expandedDepartments, setExpandedDepartments] = useState<number[]>([]);

  const [departmentModal, setDepartmentModal] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(
    null
  );
  const [departmentForm, setDepartmentForm] =
    useState<DepartmentForm>(emptyDepartmentForm);

  const [programModal, setProgramModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [programForm, setProgramForm] =
    useState<ProgramForm>(emptyProgramForm);

  const loadDepartments = async () => {
    try {
      setError("");
      const data = await apiRequest("/admin/departments");
      setDepartments(data.departments ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load departments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const activeDepartments = departments.filter((item) => item.is_active).length;

  const allPrograms = departments.flatMap((item) => item.programs ?? []);

  const activePrograms = allPrograms.filter((item) => item.is_active).length;

  const degreeOptions = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(
          allPrograms
            .map((program) => program.degree_level)
            .filter(Boolean)
        )
      ).sort(),
    ],
    [allPrograms]
  );

  const filteredDepartments = useMemo(() => {
    return departments.filter((department) => {
      const query = search.toLowerCase();

      const departmentMatches =
        department.name.toLowerCase().includes(query) ||
        department.code.toLowerCase().includes(query);

      const matchingPrograms = (department.programs ?? []).filter(
        (program) => {
          const programMatches =
            program.name.toLowerCase().includes(query) ||
            program.code.toLowerCase().includes(query);

          const degreeMatches =
            degreeFilter === "All" ||
            program.degree_level === degreeFilter;

          return (
            (query === "" || programMatches || departmentMatches) &&
            degreeMatches
          );
        }
      );

      if (!departmentMatches && matchingPrograms.length === 0) {
        return false;
      }

      if (degreeFilter !== "All" && matchingPrograms.length === 0) {
        return false;
      }

      return true;
    });
  }, [departments, search, degreeFilter]);

  const toggleExpanded = (id: number) => {
    setExpandedDepartments((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const openAddDepartment = () => {
    setEditingDepartment(null);
    setDepartmentForm(emptyDepartmentForm);
    setError("");
    setDepartmentModal(true);
  };

  const openEditDepartment = (department: Department) => {
    setEditingDepartment(department);
    setDepartmentForm({
      name: department.name,
      code: department.code,
      description: department.description ?? "",
    });
    setError("");
    setDepartmentModal(true);
  };

  const saveDepartment = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const isEditing = Boolean(editingDepartment);

      await apiRequest(
        isEditing
          ? `/admin/departments/${editingDepartment!.id}`
          : "/admin/departments",
        isEditing ? "PUT" : "POST",
        departmentForm
      );

      setDepartmentModal(false);
      setDepartmentForm(emptyDepartmentForm);
      setEditingDepartment(null);
      await loadDepartments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save department."
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleDepartmentStatus = async (department: Department) => {
    const action = department.is_active ? "deactivate" : "activate";

    if (!window.confirm(`Are you sure you want to ${action} this department?`)) {
      return;
    }

    try {
      setError("");
      await apiRequest(
        `/admin/departments/${department.id}/status`,
        "PATCH"
      );
      await loadDepartments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update department."
      );
    }
  };

  const openAddProgram = (department: Department) => {
    setSelectedDepartment(department);
    setEditingProgram(null);
    setProgramForm(emptyProgramForm);
    setError("");
    setProgramModal(true);
  };

  const openEditProgram = (department: Department, program: Program) => {
    setSelectedDepartment(department);
    setEditingProgram(program);
    setProgramForm({
      name: program.name,
      code: program.code,
      degree_level: program.degree_level,
      duration_semesters: String(program.duration_semesters),
      total_credit_required: String(program.total_credit_required),
    });
    setError("");
    setProgramModal(true);
  };

  const saveProgram = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!selectedDepartment) return;

    setSaving(true);
    setError("");

    const payload = {
      ...programForm,
      duration_semesters: Number(programForm.duration_semesters),
      total_credit_required: Number(programForm.total_credit_required),
    };

    try {
      const isEditing = Boolean(editingProgram);

      await apiRequest(
        isEditing
          ? `/admin/programs/${editingProgram!.id}`
          : `/admin/departments/${selectedDepartment.id}/programs`,
        isEditing ? "PUT" : "POST",
        payload
      );

      setProgramModal(false);
      setProgramForm(emptyProgramForm);
      setEditingProgram(null);
      setSelectedDepartment(null);
      await loadDepartments();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save program.");
    } finally {
      setSaving(false);
    }
  };

  const toggleProgramStatus = async (program: Program) => {
    const action = program.is_active ? "deactivate" : "activate";

    if (!window.confirm(`Are you sure you want to ${action} this program?`)) {
      return;
    }

    try {
      setError("");
      await apiRequest(`/admin/programs/${program.id}/status`, "PATCH");
      await loadDepartments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update program."
      );
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#102E46]">
            Departments & Programs
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage university departments and their academic programs.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddDepartment}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#102E46] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#167D8D]"
        >
          <Plus size={18} />
          Add Department
        </button>
      </div>

      {error && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <p className="whitespace-pre-line">{error}</p>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Departments",
            value: departments.length,
            icon: Building2,
          },
          {
            label: "Active Departments",
            value: activeDepartments,
            icon: GraduationCap,
          },
          {
            label: "Active Programs",
            value: activePrograms,
            icon: BookOpen,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
                <div className="rounded-lg bg-[#167D8D]/10 p-2.5 text-[#167D8D]">
                  <Icon size={20} />
                </div>
              </div>
              <p className="mt-4 text-2xl font-bold text-[#102E46]">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search department or program..."
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#167D8D]"
          />
        </div>

        <select
          value={degreeFilter}
          onChange={(event) => setDegreeFilter(event.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
        >
          {degreeOptions.map((degree) => (
            <option key={degree} value={degree}>
              {degree === "All" ? "All Degree Levels" : degree}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-16 text-sm text-slate-500">
            <Loader2 size={20} className="animate-spin" />
            Loading departments...
          </div>
        ) : filteredDepartments.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
            <Building2 className="mx-auto text-slate-300" size={36} />
            <p className="mt-3 font-medium text-slate-700">
              No departments found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Add a department or adjust your search.
            </p>
          </div>
        ) : (
          filteredDepartments.map((department) => {
            const expanded = expandedDepartments.includes(department.id);
            const programs = department.programs ?? [];

            return (
              <div
                key={department.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => toggleExpanded(department.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <div className="rounded-lg bg-[#102E46] p-3 text-white">
                      <Building2 size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-[#102E46]">
                          {department.name}
                        </h3>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                          {department.code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            department.is_active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {department.is_active ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">
                        {programs.length}{" "}
                        {programs.length === 1 ? "program" : "programs"}
                      </p>
                    </div>

                    {expanded ? (
                      <ChevronDown size={20} className="text-slate-400" />
                    ) : (
                      <ChevronRight size={20} className="text-slate-400" />
                    )}
                  </button>

                  <div className="flex items-center gap-2 sm:pl-4">
                    <button
                      type="button"
                      onClick={() => openEditDepartment(department)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleDepartmentStatus(department)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium ${
                        department.is_active
                          ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                          : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                      }`}
                    >
                      <Power size={15} />
                      {department.is_active ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="border-t border-slate-100 bg-slate-50/70 p-5">
                    <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <h4 className="font-semibold text-[#102E46]">
                          Academic Programs
                        </h4>
                        <p className="mt-1 text-xs text-slate-500">
                          Programs registered under {department.code}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openAddProgram(department)}
                        disabled={!department.is_active}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#167D8D] px-3 py-2 text-sm font-semibold text-[#167D8D] hover:bg-[#167D8D]/5 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Plus size={16} />
                        Add Program
                      </button>
                    </div>

                    {programs.length === 0 ? (
                      <div className="rounded-lg border border-dashed border-slate-300 bg-white py-8 text-center">
                        <Layers3
                          size={28}
                          className="mx-auto text-slate-300"
                        />
                        <p className="mt-2 text-sm text-slate-500">
                          No programs added to this department yet.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                        {programs.map((program) => (
                          <div
                            key={program.id}
                            className="rounded-lg border border-slate-200 bg-white p-4"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <h5 className="font-semibold text-slate-800">
                                  {program.name}
                                </h5>
                                <p className="mt-1 text-xs font-medium text-[#167D8D]">
                                  {program.code}
                                </p>
                              </div>

                              <span
                                className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${
                                  program.is_active
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-slate-100 text-slate-500"
                                }`}
                              >
                                {program.is_active ? "Active" : "Inactive"}
                              </span>
                            </div>

                            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
                              <div>
                                <p className="text-xs text-slate-400">Degree</p>
                                <p className="mt-1 text-xs font-medium text-slate-700">
                                  {program.degree_level}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-slate-400">
                                  Duration
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-700">
                                  {program.duration_semesters} semesters
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-slate-400">
                                  Credits
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-700">
                                  {Number(
                                    program.total_credit_required
                                  ).toLocaleString()}
                                </p>
                              </div>
                            </div>

                            <div className="mt-3 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                              <button
                                type="button"
                                onClick={() =>
                                  openEditProgram(department, program)
                                }
                                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                              >
                                <Pencil size={13} />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleProgramStatus(program)}
                                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                                  program.is_active
                                    ? "text-amber-700 hover:bg-amber-50"
                                    : "text-emerald-700 hover:bg-emerald-50"
                                }`}
                              >
                                <Power size={13} />
                                {program.is_active ? "Deactivate" : "Activate"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {departmentModal && (
        <Modal
          title={editingDepartment ? "Edit Department" : "Add Department"}
          onClose={() => setDepartmentModal(false)}
        >
          <form onSubmit={saveDepartment} className="space-y-4">
            <FormField
              label="Department Name"
              value={departmentForm.name}
              onChange={(value) =>
                setDepartmentForm((previous) => ({
                  ...previous,
                  name: value,
                }))
              }
              placeholder="e.g. Computer Science and Engineering"
              required
            />

            <FormField
              label="Department Code"
              value={departmentForm.code}
              onChange={(value) =>
                setDepartmentForm((previous) => ({
                  ...previous,
                  code: value.toUpperCase(),
                }))
              }
              placeholder="e.g. CSE"
              required
            />

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Description
              </span>
              <textarea
                rows={3}
                value={departmentForm.description}
                onChange={(event) =>
                  setDepartmentForm((previous) => ({
                    ...previous,
                    description: event.target.value,
                  }))
                }
                placeholder="Department description..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
              />
            </label>

            <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setDepartmentModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#102E46] px-4 py-2 text-sm font-semibold text-white hover:bg-[#167D8D] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Department"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {programModal && selectedDepartment && (
        <Modal
          title={editingProgram ? "Edit Program" : "Add Program"}
          onClose={() => setProgramModal(false)}
        >
          <form onSubmit={saveProgram} className="space-y-4">
            <div className="rounded-lg bg-slate-50 px-3 py-2.5">
              <p className="text-xs text-slate-500">Department</p>
              <p className="text-sm font-semibold text-[#102E46]">
                {selectedDepartment.name} ({selectedDepartment.code})
              </p>
            </div>

            <FormField
              label="Program Name"
              value={programForm.name}
              onChange={(value) =>
                setProgramForm((previous) => ({
                  ...previous,
                  name: value,
                }))
              }
              placeholder="e.g. BSc in Computer Science"
              required
            />

            <FormField
              label="Program Code"
              value={programForm.code}
              onChange={(value) =>
                setProgramForm((previous) => ({
                  ...previous,
                  code: value.toUpperCase(),
                }))
              }
              placeholder="e.g. BSCCSE"
              required
            />

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Degree Level
              </span>
              <select
                value={programForm.degree_level}
                onChange={(event) =>
                  setProgramForm((previous) => ({
                    ...previous,
                    degree_level: event.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
              >
                <option value="Bachelor">Bachelor</option>
                <option value="Master">Master</option>
                <option value="Diploma">Diploma</option>
                <option value="Doctoral">Doctoral</option>
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <FormField
                label="Duration (Semesters)"
                type="number"
                value={programForm.duration_semesters}
                onChange={(value) =>
                  setProgramForm((previous) => ({
                    ...previous,
                    duration_semesters: value,
                  }))
                }
                required
              />

              <FormField
                label="Total Required Credits"
                type="number"
                value={programForm.total_credit_required}
                onChange={(value) =>
                  setProgramForm((previous) => ({
                    ...previous,
                    total_credit_required: value,
                  }))
                }
                required
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setProgramModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#102E46] px-4 py-2 text-sm font-semibold text-white hover:bg-[#167D8D] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Program"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
