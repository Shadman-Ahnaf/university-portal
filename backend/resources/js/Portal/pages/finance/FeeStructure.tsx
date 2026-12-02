
import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

type FeeBasis = "Fixed" | "Per Credit" | "Percentage";
type FeeStatus = "Active" | "Inactive";

interface Fee {
  id: number;
  name: string;
  amount: number;
  basis: FeeBasis;
  semester: string;
  academicYear: string;
  applicability: string;
  status: FeeStatus;
}

const initialFees: Fee[] = [
  {
    id: 1,
    name: "Admission Fee",
    amount: 15000,
    basis: "Fixed",
    semester: "Fall",
    academicYear: "2026",
    applicability: "All Programs",
    status: "Active",
  },
  {
    id: 2,
    name: "Registration Fee",
    amount: 5000,
    basis: "Fixed",
    semester: "Fall",
    academicYear: "2026",
    applicability: "All Programs",
    status: "Active",
  },
  {
    id: 3,
    name: "Tuition Fee",
    amount: 4500,
    basis: "Per Credit",
    semester: "Fall",
    academicYear: "2026",
    applicability: "All Programs",
    status: "Active",
  },
  {
    id: 4,
    name: "Lab Fee",
    amount: 2000,
    basis: "Fixed",
    semester: "Fall",
    academicYear: "2026",
    applicability: "CSE",
    status: "Active",
  },
  {
    id: 5,
    name: "Examination Fee",
    amount: 1500,
    basis: "Fixed",
    semester: "Fall",
    academicYear: "2026",
    applicability: "All Programs",
    status: "Active",
  },
  {
    id: 6,
    name: "Late Payment Penalty",
    amount: 500,
    basis: "Fixed",
    semester: "Fall",
    academicYear: "2026",
    applicability: "All Programs",
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  amount: "",
  basis: "Fixed" as FeeBasis,
  semester: "Fall",
  academicYear: "2026",
  applicability: "All Programs",
  status: "Active" as FeeStatus,
};

export default function FeeStructure() {
  const [fees, setFees] = useState<Fee[]>(initialFees);
  const [search, setSearch] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("2026");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFee, setEditingFee] = useState<Fee | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filteredFees = useMemo(() => {
    return fees.filter((fee) => {
      const matchesSearch =
        fee.name.toLowerCase().includes(search.toLowerCase()) ||
        fee.applicability.toLowerCase().includes(search.toLowerCase());

      const matchesSemester =
        semesterFilter === "All" || fee.semester === semesterFilter;

      const matchesYear = fee.academicYear === yearFilter;

      return matchesSearch && matchesSemester && matchesYear;
    });
  }, [fees, search, semesterFilter, yearFilter]);

  const openAddModal = () => {
    setEditingFee(null);
    setForm({
      ...emptyForm,
      academicYear: yearFilter,
      semester: semesterFilter === "All" ? "Fall" : semesterFilter,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (fee: Fee) => {
    setEditingFee(fee);
    setForm({
      name: fee.name,
      amount: String(fee.amount),
      basis: fee.basis,
      semester: fee.semester,
      academicYear: fee.academicYear,
      applicability: fee.applicability,
      status: fee.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const amount = Number(form.amount);

    if (!form.name.trim() || !Number.isFinite(amount) || amount <= 0) {
      return;
    }

    if (editingFee) {
      setFees((current) =>
        current.map((fee) =>
          fee.id === editingFee.id
            ? { ...fee, ...form, name: form.name.trim(), amount }
            : fee
        )
      );
    } else {
      const newFee: Fee = {
        id: Date.now(),
        ...form,
        name: form.name.trim(),
        amount,
      };

      setFees((current) => [newFee, ...current]);
    }

    setIsModalOpen(false);
  };

  const deleteFee = (id: number) => {
    if (window.confirm("Are you sure you want to delete this fee?")) {
      setFees((current) => current.filter((fee) => fee.id !== id));
    }
  };

  const formatAmount = (amount: number) =>
    `৳${amount.toLocaleString("en-BD")}`;

  const formatBasis = (fee: Fee) => {
    if (fee.basis === "Per Credit") {
      return `${formatAmount(fee.amount)} / credit`;
    }

    if (fee.basis === "Percentage") {
      return `${fee.amount}%`;
    }

    return formatAmount(fee.amount);
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold text-slate-800">Fee Structure</h1>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-rose-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0e3055]"
        >
          <Plus size={18} />
          Add Fee
        </button>
      </div>

      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="min-w-0">
          <label className="mb-1.5 block text-sm font-medium text-slate-600">
            Academic Year
          </label>
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose-800"
          >
            <option value="2026">2026</option>
            <option value="2027">2027</option>
            <option value="2028">2028</option>
          </select>
        </div>

        <div className="min-w-0">
          <label className="mb-1.5 block text-sm font-medium text-slate-600">
            Semester
          </label>
          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
          >
            <option value="All">All Semesters</option>
            <option value="Spring">Spring</option>
            <option value="Summer">Summer</option>
            <option value="Fall">Fall</option>
          </select>
        </div>

        <div className="min-w-0">
          <label className="mb-1.5 block text-sm font-medium text-slate-600">
            Search
          </label>
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search fee or program..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </div>

      <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-800">Configured Fees</h2>
          <span className="text-sm text-slate-500">
            {filteredFees.length} entries
          </span>
        </div>

        {filteredFees.length > 0 ? (
          <div className="w-full min-w-0 overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Fee Name</th>
                  <th className="px-5 py-3 font-semibold">Amount</th>
                  <th className="px-5 py-3 font-semibold">Applicability</th>
                  <th className="px-5 py-3 font-semibold">Academic Period</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredFees.map((fee) => (
                  <tr key={fee.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {fee.name}
                      <p className="mt-1 text-xs font-normal text-slate-500">
                        {fee.basis}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-700">
                      {formatBasis(fee)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {fee.applicability}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {fee.semester} {fee.academicYear}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          fee.status === "Active"
                            ? "bg-green-50 text-green-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {fee.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(fee)}
                          aria-label={`Edit ${fee.name}`}
                          className="rounded-lg p-2 text-rose-800 hover:bg-rose-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteFee(fee.id)}
                          aria-label={`Delete ${fee.name}`}
                          className="rounded-lg p-2 text-rose-700 hover:bg-rose-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center text-sm text-slate-500">
            No fee records found for the selected filters.
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-semibold text-slate-800">
                {editingFee ? "Edit Fee" : "Add New Fee"}
              </h2>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Fee Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Library Fee"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Amount (BDT)
                  </label>
                  <input
                    required
                    min="0.01"
                    step="0.01"
                    type="number"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({ ...form, amount: e.target.value })
                    }
                    placeholder="Enter amount"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Charging Basis
                  </label>
                  <select
                    value={form.basis}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        basis: e.target.value as FeeBasis,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                  >
                    <option value="Fixed">Fixed Amount</option>
                    <option value="Per Credit">Per Credit</option>
                    <option value="Percentage">Percentage</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Academic Year
                  </label>
                  <input
                    required
                    type="number"
                    min="2020"
                    max="2100"
                    value={form.academicYear}
                    onChange={(e) =>
                      setForm({ ...form, academicYear: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Semester
                  </label>
                  <select
                    value={form.semester}
                    onChange={(e) =>
                      setForm({ ...form, semester: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                  >
                    <option value="Spring">Spring</option>
                    <option value="Summer">Summer</option>
                    <option value="Fall">Fall</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Applicable Program
                  </label>
                  <select
                    value={form.applicability}
                    onChange={(e) =>
                      setForm({ ...form, applicability: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                  >
                    <option value="All Programs">All Programs</option>
                    <option value="CSE">CSE</option>
                    <option value="EEE">EEE</option>
                    <option value="BBA">BBA</option>
                    <option value="CE">Civil Engineering</option>
                    <option value="Other">Other Programs</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as FeeStatus,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-rose-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-rose-900"
                >
                  {editingFee ? "Save Changes" : "Add Fee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
