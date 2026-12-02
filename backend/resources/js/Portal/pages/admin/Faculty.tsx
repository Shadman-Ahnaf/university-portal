import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Users,
  Mail,
  X,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";
interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  email: string;
  phone: string;
}

const initialFaculty: FacultyMember[] = [
  {
    id: "FAC-001",
    name: "Dr. Ahmed Rahman",
    designation: "Professor",
    department: "Computer Science and Engineering",
    email: "ahmed.rahman@university.edu",
    phone: "+880 1711-000001",
  },
  {
    id: "FAC-002",
    name: "Dr. Nusrat Jahan",
    designation: "Associate Professor",
    department: "Computer Science and Engineering",
    email: "nusrat.jahan@university.edu",
    phone: "+880 1711-000002",
  },
  {
    id: "FAC-003",
    name: "Md. Tanvir Hasan",
    designation: "Assistant Professor",
    department: "Electrical and Electronic Engineering",
    email: "tanvir.hasan@university.edu",
    phone: "+880 1711-000003",
  },
  {
    id: "FAC-004",
    name: "Dr. Farhana Islam",
    designation: "Professor",
    department: "Civil Engineering",
    email: "farhana.islam@university.edu",
    phone: "+880 1711-000004",
  },
  {
    id: "FAC-005",
    name: "Sabbir Hossain",
    designation: "Lecturer",
    department: "Mechanical Engineering",
    email: "sabbir.hossain@university.edu",
    phone: "+880 1711-000005",
  },
  {
    id: "FAC-006",
    name: "Dr. Samira Akter",
    designation: "Associate Professor",
    department: "Department of English",
    email: "samira.akter@university.edu",
    phone: "+880 1711-000006",
  },
  {
    id: "FAC-007",
    name: "Mohammad Arif",
    designation: "Assistant Professor",
    department: "Business Administration",
    email: "mohammad.arif@university.edu",
    phone: "+880 1711-000007",
  },
  {
    id: "FAC-008",
    name: "Dr. Mahmudul Karim",
    designation: "Professor",
    department: "Finance",
    email: "mahmud.karim@university.edu",
    phone: "+880 1711-000008",
  },
  {
    id: "FAC-009",
    name: "Nadia Sultana",
    designation: "Lecturer",
    department: "Agriculture",
    email: "nadia.sultana@university.edu",
    phone: "+880 1711-000009",
  },
];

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

export default function Faculty() {
  const [faculty, setFaculty] = useState<FacultyMember[]>(() => {
  const saved = JSON.parse(localStorage.getItem("portal-faculty") || "[]");
  return [...initialFaculty, ...saved];
});
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [editingFaculty, setEditingFaculty] = useState<FacultyMember | null>(null);

  const filteredFaculty = useMemo(() => {
    const query = search.toLowerCase().trim();

    return faculty.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(query) ||
        member.id.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.designation.toLowerCase().includes(query);

      const matchesDepartment =
        departmentFilter === "All Departments" ||
        member.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [faculty, search, departmentFilter]);

  const handleDelete = (member: FacultyMember) => {
    if (window.confirm(`Are you sure you want to remove ${member.name}?`)) {
      setFaculty((current) =>
        current.filter((item) => item.id !== member.id)
      );
    }
  };

  const handleUpdate = () => {
    if (!editingFaculty) return;

    setFaculty((current) =>
      current.map((member) =>
        member.id === editingFaculty.id ? editingFaculty : member
      )
    );

    setEditingFaculty(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Faculty Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage university faculty members and their departmental information.
          </p>
        </div>

        <Link
  to="/admin/faculty/add"
  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#126b79]"
>
  <Plus size={18} />
  Add Faculty
</Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Faculty</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {faculty.length}
              </p>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Users size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Departments Represented</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {new Set(faculty.map((member) => member.department)).size}
              </p>
            </div>
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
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
              placeholder="Search by name, faculty ID, designation or email..."
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#167D8D]"
          >
            <option>All Departments</option>
            {departments.map((department) => (
              <option key={department}>{department}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Faculty Member</th>
                <th className="px-5 py-4 font-semibold">Faculty ID</th>
                <th className="px-5 py-4 font-semibold">Designation</th>
                <th className="px-5 py-4 font-semibold">Department</th>
                <th className="px-5 py-4 font-semibold">Contact</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredFaculty.map((member) => (
                <tr key={member.id} className="transition hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                        {member.name
                          .split(" ")
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {member.name}
                        </p>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-700">
                    {member.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {member.designation}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {member.department}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail size={15} className="text-slate-400" />
                      {member.phone}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingFaculty({ ...member })}
                        title="Edit faculty"
                        className="rounded-lg p-2 text-blue-700 hover:bg-blue-50"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(member)}
                        title="Remove faculty"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredFaculty.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <Users className="mx-auto mb-3 text-slate-300" size={30} />
                    <p className="text-sm font-medium text-slate-600">
                      No faculty members found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or department filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredFaculty.length} of {faculty.length} faculty members
        </div>
      </section>

      {editingFaculty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-bold text-slate-900">Edit Faculty</h2>
              <button
                type="button"
                onClick={() => setEditingFaculty(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full Name
                </span>
                <input
                  value={editingFaculty.name}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      name: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Designation
                </span>
                <select
                  value={editingFaculty.designation}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      designation: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                >
                  {[
                    "Professor",
                    "Associate Professor",
                    "Assistant Professor",
                    "Lecturer",
                  ].map((designation) => (
                    <option key={designation}>{designation}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Department
                </span>
                <select
                  value={editingFaculty.department}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      department: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                >
                  {departments.map((department) => (
                    <option key={department}>{department}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email
                </span>
                <input
                  type="email"
                  value={editingFaculty.email}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      email: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Phone
                </span>
                <input
                  value={editingFaculty.phone}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      phone: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#167D8D]"
                />
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">
              <button
                type="button"
                onClick={() => setEditingFaculty(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleUpdate}
                disabled={!editingFaculty.name.trim() || !editingFaculty.email.trim()}
                className="rounded-lg bg-[#167D8D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#126b79] disabled:cursor-not-allowed disabled:opacity-50"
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
