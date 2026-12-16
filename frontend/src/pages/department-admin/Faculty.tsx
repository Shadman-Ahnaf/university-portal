
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  Eye,
  RefreshCw,
  X,
  Mail,
  Phone,
  Building2,
  GraduationCap,
  BriefcaseBusiness,
  Filter,
  UserRound,
} from "lucide-react";

interface FacultyMember {
  id: number;
  faculty_number: string;
  name: string;
  email: string;
  designation: string;
  phone: string;
  employment_status: string;
}

interface Department {
  id: number;
  name: string;
  code: string;
}

interface FacultyResponse {
  department: Department;
  faculty: FacultyMember[];
  total_faculty: number;
}

type StatusFilter = "All" | "Active" | "Inactive";

export default function DepartmentFaculty() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [department, setDepartment] = useState<Department | null>(null);
  const [totalFaculty, setTotalFaculty] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [selectedFaculty, setSelectedFaculty] =
    useState<FacultyMember | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/department-admin/faculty", {
        method: "GET",
        credentials: "same-origin",
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      if (!response.ok) {
        throw new Error(
          `Unable to load faculty records (${response.status}).`
        );
      }

      const data: FacultyResponse = await response.json();

      setFaculty(data.faculty);
      setDepartment(data.department);
      setTotalFaculty(data.total_faculty);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading faculty."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const filteredFaculty = useMemo(() => {
    const query = search.toLowerCase().trim();

    return faculty.filter((member) => {
      const matchesSearch = [
        member.faculty_number,
        member.name,
        member.email,
        member.designation,
      ].some((value) => value?.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "All" ||
        member.employment_status.toLowerCase() ===
          statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [faculty, search, statusFilter]);

  const getStatusStyle = (status: string) => {
    return status.toLowerCase() === "active"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
      : "bg-gray-100 text-gray-600 ring-gray-500/20";
  };

  return (
    <div className="min-h-screen bg-slate-50/70 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>

            <h1 className="text-2xl font-bold tracking-tight text-[#102E46] sm:text-3xl">
              Faculty Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View and manage faculty information within your department.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchFaculty}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Department and Count */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-[#167D8D]">
                <Building2 size={22} />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-slate-500">Assigned Department</p>
                <h2 className="mt-1 truncate font-semibold text-[#102E46]">
                  {department?.name || "Loading department..."}
                </h2>
                {department && (
                  <p className="mt-0.5 text-xs text-slate-400">
                    Department Code: {department.code}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Users size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Faculty Members</p>
                <p className="mt-1 text-2xl font-bold text-[#102E46]">
                  {loading ? "—" : totalFaculty}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Faculty Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-[#102E46]">
                Faculty Directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Faculty records for your assigned department.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search faculty..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10 sm:w-64"
                />
              </div>

              <div className="relative">
                <Filter
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as StatusFilter)
                  }
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-700 outline-none focus:border-[#167D8D] sm:w-36"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {error && (
            <div className="m-5 flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-red-700">{error}</p>
              <button
                type="button"
                onClick={fetchFaculty}
                className="text-sm font-semibold text-red-700 hover:underline"
              >
                Try again
              </button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4">Faculty ID</th>
                  <th className="px-5 py-4">Faculty Member</th>
                  <th className="px-5 py-4">Designation</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-14 text-center">
                      <RefreshCw
                        size={22}
                        className="mx-auto animate-spin text-[#167D8D]"
                      />
                      <p className="mt-3 text-sm text-slate-500">
                        Loading faculty records...
                      </p>
                    </td>
                  </tr>
                ) : !error && filteredFaculty.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-14 text-center">
                      <Users
                        size={30}
                        className="mx-auto text-slate-300"
                      />
                      <p className="mt-3 font-medium text-slate-700">
                        No faculty members found
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Try changing your search or status filter.
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredFaculty.map((member) => (
                    <tr
                      key={member.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#167D8D]">
                        {member.faculty_number}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-[#167D8D]">
                            <UserRound size={19} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-800">
                              {member.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {member.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {member.designation}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                        {member.phone}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusStyle(
                            member.employment_status
                          )}`}
                        >
                          {member.employment_status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedFaculty(member)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-[#167D8D] hover:bg-cyan-50 hover:text-[#167D8D]"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing {loading ? 0 : filteredFaculty.length} of{" "}
              {totalFaculty} faculty members
            </p>
            <p className="text-xs text-slate-400">
              {department?.code || "Department"} Faculty Directory
            </p>
          </div>
        </div>
      </div>

      {/* Faculty Details Modal */}
      {selectedFaculty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#102E46] px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Faculty Details
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Complete faculty information
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-[#167D8D]">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#102E46]">
                    {selectedFaculty.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {selectedFaculty.faculty_number}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 text-[#167D8D]" />
                  <div>
                    <p className="text-xs text-slate-400">Email Address</p>
                    <p className="mt-1 break-all text-sm font-medium text-slate-700">
                      {selectedFaculty.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 text-[#167D8D]" />
                  <div>
                    <p className="text-xs text-slate-400">Phone Number</p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {selectedFaculty.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BriefcaseBusiness
                    size={18}
                    className="mt-0.5 text-[#167D8D]"
                  />
                  <div>
                    <p className="text-xs text-slate-400">Designation</p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {selectedFaculty.designation}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 size={18} className="mt-0.5 text-[#167D8D]" />
                  <div>
                    <p className="text-xs text-slate-400">Department</p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {department?.name || "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">
                    Employment Status
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusStyle(
                      selectedFaculty.employment_status
                    )}`}
                  >
                    {selectedFaculty.employment_status}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                className="mt-7 w-full rounded-lg bg-[#102E46] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#167D8D]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
