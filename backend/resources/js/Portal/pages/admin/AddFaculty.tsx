
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save, UserPlus } from "lucide-react";

const departments = [
  "Computer Science and Engineering",
  "Electrical and Electronic Engineering",
  "Civil Engineering",
  "Mechanical Engineering",
  "Department of English",
  "Business Administration",
  "Finance",
  "Agriculture",
];

const designations = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Lecturer",
  "Adjunct Faculty",
  "Visiting Faculty",
];

const initialForm = {
  id: "",
  title: "Dr.",
  firstName: "",
  middleName: "",
  lastName: "",
  designation: "",
  department: "",
  employmentType: "Full-time",
  joiningDate: "",
  email: "",
  phone: "",
  officeRoom: "",
  highestQualification: "",
  specialization: "",
  institution: "",
  status: "Active",
};

export default function AddFaculty() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fullName = [
      form.firstName,
      form.middleName,
      form.lastName,
    ]
      .filter(Boolean)
      .join(" ");

    const newFaculty = {
      id: form.id.trim(),
      name: `${form.title === "None" ? "" : form.title + " "}${fullName}`.trim(),
      designation: form.designation,
      department: form.department,
      email: form.email.trim(),
      phone: form.phone.trim(),
      employmentType: form.employmentType,
      joiningDate: form.joiningDate,
      officeRoom: form.officeRoom,
      highestQualification: form.highestQualification,
      specialization: form.specialization,
      institution: form.institution,
      status: form.status,
    };

    const existing = JSON.parse(
      localStorage.getItem("portal-faculty") || "[]"
    );

    const duplicate = existing.some(
      (member: { id: string; email: string }) =>
        member.id.toLowerCase() === newFaculty.id.toLowerCase() ||
        member.email.toLowerCase() === newFaculty.email.toLowerCase()
    );

    if (duplicate) {
      window.alert("A faculty member with this ID or email already exists.");
      return;
    }

    localStorage.setItem(
      "portal-faculty",
      JSON.stringify([...existing, newFaculty])
    );

    window.alert("Faculty member added successfully.");
    navigate("/admin/faculty");
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10";

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          to="/admin/faculty"
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50"
          aria-label="Back to faculty"
        >
          <ArrowLeft size={19} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add Faculty</h1>
          <p className="mt-1 text-sm text-slate-500">
            Enter the faculty member's personal, academic and employment information.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
              <UserPlus size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800">Personal Information</h2>
              <p className="text-xs text-slate-500">Faculty member's identity details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
            <label>
              <span className={labelClass}>Faculty ID *</span>
              <input
                required
                value={form.id}
                onChange={(e) => updateField("id", e.target.value)}
                placeholder="e.g. FAC-010"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Title</span>
              <select
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                className={inputClass}
              >
                <option>Dr.</option>
                <option>Prof.</option>
                <option>Mr.</option>
                <option>Ms.</option>
                <option>Mrs.</option>
                <option>None</option>
              </select>
            </label>

            <label>
              <span className={labelClass}>First Name *</span>
              <input
                required
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                placeholder="First name"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Middle Name</span>
              <input
                value={form.middleName}
                onChange={(e) => updateField("middleName", e.target.value)}
                placeholder="Middle name"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Last Name *</span>
              <input
                required
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                placeholder="Last name"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Employment Status *</span>
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className={inputClass}
              >
                <option>Active</option>
                <option>On Leave</option>
                <option>Inactive</option>
              </select>
            </label>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-800">Employment Information</h2>
            <p className="mt-1 text-xs text-slate-500">
              Department, designation and employment details
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
            <label>
              <span className={labelClass}>Designation *</span>
              <select
                required
                value={form.designation}
                onChange={(e) => updateField("designation", e.target.value)}
                className={inputClass}
              >
                <option value="">Select designation</option>
                {designations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              <span className={labelClass}>Department *</span>
              <select
                required
                value={form.department}
                onChange={(e) => updateField("department", e.target.value)}
                className={inputClass}
              >
                <option value="">Select department</option>
                {departments.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              <span className={labelClass}>Employment Type *</span>
              <select
                required
                value={form.employmentType}
                onChange={(e) => updateField("employmentType", e.target.value)}
                className={inputClass}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contractual</option>
                <option>Visiting</option>
              </select>
            </label>

            <label>
              <span className={labelClass}>Joining Date *</span>
              <input
                required
                type="date"
                value={form.joiningDate}
                onChange={(e) => updateField("joiningDate", e.target.value)}
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Office / Room Number</span>
              <input
                value={form.officeRoom}
                onChange={(e) => updateField("officeRoom", e.target.value)}
                placeholder="e.g. Building 2, Room 405"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-800">Academic Qualifications</h2>
            <p className="mt-1 text-xs text-slate-500">
              Highest academic qualification and specialization
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <label>
              <span className={labelClass}>Highest Qualification *</span>
              <select
                required
                value={form.highestQualification}
                onChange={(e) => updateField("highestQualification", e.target.value)}
                className={inputClass}
              >
                <option value="">Select qualification</option>
                <option>PhD</option>
                <option>MPhil</option>
                <option>Master's Degree</option>
                <option>Bachelor's Degree</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              <span className={labelClass}>Specialization / Research Area</span>
              <input
                value={form.specialization}
                onChange={(e) => updateField("specialization", e.target.value)}
                placeholder="e.g. Artificial Intelligence"
                className={inputClass}
              />
            </label>

            <label className="sm:col-span-2">
              <span className={labelClass}>Institution / Awarding University</span>
              <input
                value={form.institution}
                onChange={(e) => updateField("institution", e.target.value)}
                placeholder="Name of institution"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-800">Contact Information</h2>
            <p className="mt-1 text-xs text-slate-500">
              Official communication details
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <label>
              <span className={labelClass}>Official Email *</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="name@university.edu"
                className={inputClass}
              />
            </label>

            <label>
              <span className={labelClass}>Contact Number *</span>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+880 1XXXXXXXXX"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/admin/faculty"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#126b79]"
          >
            <Save size={17} />
            Save Faculty
          </button>
        </div>
      </form>
    </div>
  );
}
