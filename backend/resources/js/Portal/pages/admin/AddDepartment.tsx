
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Building2,
  BookOpen,
} from "lucide-react";

interface ProgramForm {
  id: string;
  name: string;
  code: string;
  degree: string;
  duration: string;
  creditHours: string;
  studyMode: string;
  status: string;
}

const degreeOptions = ["BSc", "MSc", "BBA", "MBA", "BA"];

const createProgram = (): ProgramForm => ({
  id: `PRG-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  name: "",
  code: "",
  degree: "",
  duration: "",
  creditHours: "",
  studyMode: "Full-time",
  status: "Active",
});

const initialForm = {
  id: "",
  name: "",
  code: "",
  facultySchool: "",
  description: "",
  officeLocation: "",
  contactEmail: "",
  contactPhone: "",
  headOfDepartment: "",
  status: "Active",
};

export default function AddDepartment() {
  const navigate = useNavigate();
  const [department, setDepartment] = useState(initialForm);
  const [programs, setPrograms] = useState<ProgramForm[]>([createProgram()]);

  const updateDepartment = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setDepartment((current) => ({ ...current, [field]: value }));
  };

  const updateProgram = (
    id: string,
    field: keyof ProgramForm,
    value: string
  ) => {
    setPrograms((current) =>
      current.map((program) =>
        program.id === id ? { ...program, [field]: value } : program
      )
    );
  };

  const addProgram = () => {
    setPrograms((current) => [...current, createProgram()]);
  };

  const removeProgram = (id: string) => {
    if (programs.length === 1) {
      window.alert("A department must have at least one program.");
      return;
    }

    setPrograms((current) => current.filter((program) => program.id !== id));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newDepartment = {
      id: department.id.trim(),
      name: department.name.trim(),
      code: department.code.trim().toUpperCase(),
      programs: programs.map((program, index) => ({
        id: program.code.trim()
          ? program.code.trim().toUpperCase()
          : `PRG-${Date.now()}-${index}`,
        name: program.name.trim(),
        degree: program.degree,
        duration: program.duration.trim(),
        code: program.code.trim().toUpperCase(),
        creditHours: program.creditHours,
        studyMode: program.studyMode,
        status: program.status,
      })),
      facultySchool: department.facultySchool.trim(),
      description: department.description.trim(),
      officeLocation: department.officeLocation.trim(),
      contactEmail: department.contactEmail.trim(),
      contactPhone: department.contactPhone.trim(),
      headOfDepartment: department.headOfDepartment.trim(),
      status: department.status,
    };

    const existing = JSON.parse(
      localStorage.getItem("portal-departments") || "[]"
    );

    const duplicate = existing.some(
      (item: { id: string; code: string }) =>
        item.id.toLowerCase() === newDepartment.id.toLowerCase() ||
        item.code.toLowerCase() === newDepartment.code.toLowerCase()
    );

    if (duplicate) {
      window.alert("A department with this ID or code already exists.");
      return;
    }

    localStorage.setItem(
      "portal-departments",
      JSON.stringify([...existing, newDepartment])
    );

    window.alert("Department and programs added successfully.");
    navigate("/admin/departments");
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10";

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          to="/admin/departments"
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50"
          aria-label="Back to departments"
        >
          <ArrowLeft size={19} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Add Department & Programs
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Define a department and configure the academic programs it offers.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
              <Building2 size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800">Department Information</h2>
              <p className="text-xs text-slate-500">
                General identity and administrative details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
            <label>
              <span className={labelClass}>Department ID *</span>
              <input
                required
                value={department.id}
                onChange={(e) => updateDepartment("id", e.target.value)}
                placeholder="e.g. DEP-009"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Department Code *</span>
              <input
                required
                value={department.code}
                onChange={(e) => updateDepartment("code", e.target.value)}
                placeholder="e.g. CSE"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Department Status *</span>
              <select
                value={department.status}
                onChange={(e) => updateDepartment("status", e.target.value)}
                className={inputClass}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </label>

            <label className="sm:col-span-2 lg:col-span-3">
              <span className={labelClass}>Department Name *</span>
              <input
                required
                value={department.name}
                onChange={(e) => updateDepartment("name", e.target.value)}
                placeholder="Enter official department name"
                className={inputClass}
              />
            </label>

            <label className="sm:col-span-2 lg:col-span-3">
              <span className={labelClass}>Faculty / School</span>
              <input
                value={department.facultySchool}
                onChange={(e) => updateDepartment("facultySchool", e.target.value)}
                placeholder="e.g. Faculty of Engineering and Technology"
                className={inputClass}
              />
            </label>

            <label className="sm:col-span-2 lg:col-span-3">
              <span className={labelClass}>Department Description</span>
              <textarea
                rows={3}
                value={department.description}
                onChange={(e) => updateDepartment("description", e.target.value)}
                placeholder="Brief academic scope and responsibilities of the department"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-800">Department Administration & Contact</h2>
            <p className="mt-1 text-xs text-slate-500">
              Department head and official contact details
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <label>
              <span className={labelClass}>Head of Department</span>
              <input
                value={department.headOfDepartment}
                onChange={(e) => updateDepartment("headOfDepartment", e.target.value)}
                placeholder="Name of department head"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Office Location</span>
              <input
                value={department.officeLocation}
                onChange={(e) => updateDepartment("officeLocation", e.target.value)}
                placeholder="Building, floor or room"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Official Email</span>
              <input
                type="email"
                value={department.contactEmail}
                onChange={(e) => updateDepartment("contactEmail", e.target.value)}
                placeholder="department@university.edu"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Contact Number</span>
              <input
                type="tel"
                value={department.contactPhone}
                onChange={(e) => updateDepartment("contactPhone", e.target.value)}
                placeholder="+880 1XXXXXXXXX"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                <BookOpen size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-800">Academic Programs</h2>
                <p className="text-xs text-slate-500">
                  Add one or more programs under this department
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={addProgram}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#167D8D] px-3 py-2 text-sm font-semibold text-[#167D8D] hover:bg-teal-50"
            >
              <Plus size={17} />
              Add Program
            </button>
          </div>

          <div className="space-y-4 p-5">
            {programs.map((program, index) => (
              <div
                key={program.id}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">
                    Program {index + 1}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeProgram(program.id)}
                    className="inline-flex items-center gap-1 rounded-lg p-2 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <label className="sm:col-span-2 lg:col-span-3">
                    <span className={labelClass}>Program Name *</span>
                    <input
                      required
                      value={program.name}
                      onChange={(e) =>
                        updateProgram(program.id, "name", e.target.value)
                      }
                      placeholder="e.g. Bachelor of Science in Computer Science and Engineering"
                      className={inputClass}
                    />
                  </label>

                  <label>
                    <span className={labelClass}>Program Code</span>
                    <input
                      value={program.code}
                      onChange={(e) =>
                        updateProgram(program.id, "code", e.target.value)
                      }
                      placeholder="e.g. BS-CSE"
                      className={inputClass}
                    />
                  </label>

                  <label>
                    <span className={labelClass}>Degree Level *</span>
                    <select
                      required
                      value={program.degree}
                      onChange={(e) =>
                        updateProgram(program.id, "degree", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="">Select degree</option>
                      {degreeOptions.map((degree) => (
                        <option key={degree}>{degree}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span className={labelClass}>Program Duration *</span>
                    <input
                      required
                      value={program.duration}
                      onChange={(e) =>
                        updateProgram(program.id, "duration", e.target.value)
                      }
                      placeholder="e.g. 4 Years"
                      className={inputClass}
                    />
                  </label>

                  <label>
                    <span className={labelClass}>Total Credit Hours</span>
                    <input
                      type="number"
                      min="0"
                      value={program.creditHours}
                      onChange={(e) =>
                        updateProgram(program.id, "creditHours", e.target.value)
                      }
                      placeholder="e.g. 140"
                      className={inputClass}
                    />
                  </label>

                  <label>
                    <span className={labelClass}>Study Mode</span>
                    <select
                      value={program.studyMode}
                      onChange={(e) =>
                        updateProgram(program.id, "studyMode", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Evening</option>
                      <option>Weekend</option>
                    </select>
                  </label>

                  <label>
                    <span className={labelClass}>Program Status</span>
                    <select
                      value={program.status}
                      onChange={(e) =>
                        updateProgram(program.id, "status", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/admin/departments"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#126b79]"
          >
            <Save size={17} />
            Save Department & Programs
          </button>
        </div>
      </form>
    </div>
  );
}
