
import { useMemo, useState } from "react";
import { Search, ClipboardList, Eye, Filter } from "lucide-react";

interface AdmissionRecord {
  id: string;
  name: string;
  program: string;
  department: string;
  admissionTerm: string;
  admissionDate: string;
  status: "Completed" | "Pending";
}

interface RegisteredStudent {
  id: string;
  name: string;
  program: string;
  department: string;
  admissionTerm: string;
  admissionDate: string;
}

const initialRecords: AdmissionRecord[] = [
  {
    id: "2026-001",
    name: "Ahmed Rahman",
    program: "BCSE",
    department: "Computer Science",
    admissionTerm: "Fall 2026",
    admissionDate: "2026-11-20",
    status: "Completed",
  },
  {
    id: "2026-002",
    name: "Nusrat Jahan",
    program: "BBA",
    department: "Business Administration",
    admissionTerm: "Fall 2026",
    admissionDate: "2026-11-21",
    status: "Pending",
  },
  {
    id: "2026-003",
    name: "Tanvir Hasan",
    program: "BEEE",
    department: "Electrical Engineering",
    admissionTerm: "Fall 2026",
    admissionDate: "2026-11-22",
    status: "Completed",
  },
];

export default function AdmissionRecords() {
  const [records] = useState<AdmissionRecord[]>(() => {
    try {
      const savedStudents = JSON.parse(
        localStorage.getItem("admission-students") || "[]"
      ) as RegisteredStudent[];

      const registeredRecords: AdmissionRecord[] = savedStudents.map(
        (student) => ({
          id: student.id,
          name: student.name,
          program: student.program,
          department: student.department,
          admissionTerm: student.admissionTerm,
          admissionDate: student.admissionDate,
          status: "Completed",
        })
      );

      const existingIds = new Set(initialRecords.map((record) => record.id));

      return [
        ...initialRecords,
        ...registeredRecords.filter(
          (record) => !existingIds.has(record.id)
        ),
      ];
    } catch {
      return initialRecords;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch = [
        record.id,
        record.name,
        record.program,
        record.department,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [records, search, statusFilter]);

  const completedCount = records.filter(
    (record) => record.status === "Completed"
  ).length;

  const pendingCount = records.filter(
    (record) => record.status === "Pending"
  ).length;

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Admission Records
        </h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Summary title="Total Records" value={records.length} />
        <Summary title="Completed" value={completedCount} />
        <Summary title="Pending" value={pendingCount} />
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, ID, program..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#167D8D]"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#167D8D]"
            >
              <option value="All">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Student Name</th>
                <th className="px-5 py-4">Program</th>
                <th className="px-5 py-4">Admission Term</th>
                <th className="px-5 py-4">Admission Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {record.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">
                      {record.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {record.department}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {record.program}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {record.admissionTerm}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {record.admissionDate}
                  </td>
                  <td className="px-5 py-4">
                    <Status status={record.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        window.alert(
                          `Admission record: ${record.id}\n${record.name}`
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-slate-100 md:hidden">
          {filteredRecords.map((record) => (
            <div key={record.id} className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-800">
                    {record.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {record.id} · {record.program}
                  </p>
                </div>
                <Status status={record.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-slate-400">Admission Term</p>
                  <p className="mt-1 font-medium text-slate-700">
                    {record.admissionTerm}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Admission Date</p>
                  <p className="mt-1 font-medium text-slate-700">
                    {record.admissionDate}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                {record.department}
              </p>
            </div>
          ))}
        </div>

        {filteredRecords.length === 0 && (
          <div className="p-10 text-center">
            <ClipboardList
              size={30}
              className="mx-auto text-slate-300"
            />
            <p className="mt-3 text-sm font-medium text-slate-600">
              No admission records found
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function Summary({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

function Status({ status }: { status: "Completed" | "Pending" }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        status === "Completed"
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {status}
    </span>
  );
}
