
import { useMemo, useState } from "react";
import { Search, Filter, Eye, Users } from "lucide-react";

interface FacultyMember {
  id: string;
  name: string;
  email: string;
  designation: string;
  specialization: string;
  employmentType: string;
  status: "Active" | "Inactive";
}

const initialFaculty: FacultyMember[] = [
  {
    id: "FAC-001",
    name: "Dr. Mahmud Hasan",
    email: "mahmud.hasan@example.com",
    designation: "Professor",
    specialization: "Artificial Intelligence",
    employmentType: "Full-time",
    status: "Active",
  },
  {
    id: "FAC-002",
    name: "Dr. Nusrat Karim",
    email: "nusrat.karim@example.com",
    designation: "Associate Professor",
    specialization: "Data Science",
    employmentType: "Full-time",
    status: "Active",
  },
  {
    id: "FAC-003",
    name: "Md. Arif Hossain",
    email: "arif.hossain@example.com",
    designation: "Assistant Professor",
    specialization: "Software Engineering",
    employmentType: "Full-time",
    status: "Active",
  },
  {
    id: "FAC-004",
    name: "Farzana Rahman",
    email: "farzana.rahman@example.com",
    designation: "Lecturer",
    specialization: "Computer Networks",
    employmentType: "Part-time",
    status: "Inactive",
  },
  {
    id: "FAC-005",
    name: "Sabbir Ahmed",
    email: "sabbir.ahmed@example.com",
    designation: "Lecturer",
    specialization: "Database Systems",
    employmentType: "Full-time",
    status: "Active",
  },
];

export default function DepartmentFaculty() {
  const [faculty] = useState<FacultyMember[]>(initialFaculty);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedFaculty, setSelectedFaculty] =
    useState<FacultyMember | null>(null);

  const filteredFaculty = useMemo(() => {
    return faculty.filter((member) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        member.id.toLowerCase().includes(searchValue) ||
        member.name.toLowerCase().includes(searchValue) ||
        member.email.toLowerCase().includes(searchValue) ||
        member.designation.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || member.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [faculty, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Faculty Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Computer Science & Engineering
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700">
          <Users size={18} />
          {faculty.length} Faculty Members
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
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by faculty ID, name, email or designation"
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Faculty ID</th>
                <th className="px-5 py-4 font-medium">Faculty Name</th>
                <th className="px-5 py-4 font-medium">Designation</th>
                <th className="px-5 py-4 font-medium">Specialization</th>
                <th className="px-5 py-4 font-medium">Employment</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-center font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredFaculty.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {member.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">
                      {member.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {member.email}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {member.designation}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {member.specialization}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {member.employmentType}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        member.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelectedFaculty(member)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredFaculty.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    No faculty members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {filteredFaculty.length} of {faculty.length} faculty members
        </div>
      </div>

      {selectedFaculty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Faculty Details
              </h2>
              <button
                onClick={() => setSelectedFaculty(null)}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Faculty Name</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedFaculty.name}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Faculty ID</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedFaculty.id}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Email</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedFaculty.email}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Designation</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedFaculty.designation}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Specialization</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedFaculty.specialization}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Employment Type</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedFaculty.employmentType}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Status</p>
                <p className="mt-1 font-medium text-slate-800">
                  {selectedFaculty.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
