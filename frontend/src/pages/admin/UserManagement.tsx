import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Pencil,
  X,
  Building2,
  Mail,
  Phone,
} from "lucide-react";

type StaffRole =
  | "Department Admin"
  | "Admission Officer"
  | "Finance Officer"
  | "Instructor";

type AccountStatus = "Active" | "Inactive";

interface StaffAccount {
  id: number;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  department: string;
  departmentId?: number;
  status: AccountStatus;
  createdAt: string;
}

interface RoleOption {
  id: number;
  name: StaffRole;
}

interface DepartmentOption {
  id: number;
  name: string;
}

interface StaffResponse {
  staff: StaffAccount[];
  roles: RoleOption[];
  departments: DepartmentOption[];
  counts: {
    total: number;
    active: number;
    inactive: number;
    instructors: number;
  };
}

interface StaffForm {
  name: string;
  email: string;
  phone: string;
  role: StaffRole | "";
  departmentId: string;
  password: string;
}
const ROLE_SLUGS: Record<StaffRole, string> = {
  "Department Admin": "department_admin",
  "Admission Officer": "admission_officer",
  "Finance Officer": "finance_officer",
  Instructor: "instructor",
};
const emptyForm: StaffForm = {
  name: "",
  email: "",
  phone: "",
  role: "",
  departmentId: "",
  password: "",
};

const requiresDepartment = (role: string) =>
  role === "Department Admin" || role === "Instructor";

async function staffRequest(url: string, options: RequestInit = {}) {
  const csrfCookie = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith("XSRF-TOKEN="))
    ?.split("=")
    .slice(1)
    .join("=");

  const response = await fetch(url, {
    credentials: "same-origin",
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(csrfCookie
        ? { "X-XSRF-TOKEN": decodeURIComponent(csrfCookie) }
        : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error("Your session may have expired or you do not have permission.");
    }

    if (response.status === 419) {
      throw new Error("Your session has expired. Please refresh the page and try again.");
    }

    if (data.errors) {
      const firstError = Object.values(data.errors).flat()[0];
      throw new Error(String(firstError));
    }

    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
}

export default function UserManagement() {
  const [staff, setStaff] = useState<StaffAccount[]>([]);
  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);
  const [counts, setCounts] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    instructors: 0,
  });

  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<StaffForm>(emptyForm);
  const [error, setError] = useState("");

  const loadStaff = async () => {
    try {
      setPageError("");

      const data: StaffResponse = await staffRequest("/admin/staff");

      setStaff(data.staff);
      setRoles(data.roles);
      setDepartments(data.departments);
      setCounts(data.counts);
    } catch (err) {
      setPageError(
        err instanceof Error ? err.message : "Unable to load staff accounts."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStaff();
  }, []);

  const filteredStaff = useMemo(() => {
    return staff.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        item.name,
        item.employeeId,
        item.email,
        item.role,
        item.department,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesRole = roleFilter === "All" || item.role === roleFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [staff, search, roleFilter, statusFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (item: StaffAccount) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      email: item.email,
      phone: item.phone || "",
      role: item.role,
      departmentId: item.departmentId
        ? String(item.departmentId)
        : "",
      password: "",
    });
    setError("");
    setModalOpen(true);
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.role) {
      setError("Please select a staff role.");
      return;
    }

    if (requiresDepartment(form.role) && !form.departmentId) {
      setError("Please assign a department for this role.");
      return;
    }

    if (!editingId && form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setSaving(true);

    try {
      const payload: Record<string, string | number | null> = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: ROLE_SLUGS[form.role],
        department_id: requiresDepartment(form.role)
          ? Number(form.departmentId)
          : null,
      };

      if (!editingId) {
        payload.password = form.password;
      }

      if (editingId) {
        await staffRequest(`/admin/staff/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        const result = await staffRequest("/admin/staff", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        alert(
          `Staff account created successfully.\nEmployee ID: ${result.employeeId}`
        );
      }

      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadStaff();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save staff account."
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (item: StaffAccount) => {
    const action = item.status === "Active" ? "deactivate" : "activate";

    if (!window.confirm(`Are you sure you want to ${action} ${item.name}'s account?`)) {
      return;
    }

    try {
      setPageError("");

      await staffRequest(`/admin/staff/${item.id}/status`, {
        method: "PATCH",
      });

      await loadStaff();
    } catch (err) {
      setPageError(
        err instanceof Error ? err.message : "Unable to update account status."
      );
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            User Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage staff accounts and their system access.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#126B79]"
        >
          <Plus size={18} />
          Create Staff Account
        </button>
      </div>

      {pageError && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
        >
          <span>{pageError}</span>
          <button
            onClick={loadStaff}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard label="Total Staff" value={counts.total} icon={<Users size={20} />} color="blue" />
        <StatCard label="Active Accounts" value={counts.active} icon={<UserCheck size={20} />} color="green" />
        <StatCard label="Inactive Accounts" value={counts.inactive} icon={<UserX size={20} />} color="rose" />
        <StatCard label="Instructors" value={counts.instructors} icon={<ShieldCheck size={20} />} color="purple" />
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">Staff Directory</h2>
            <p className="mt-1 text-xs text-slate-500">
              View and manage university staff accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="relative sm:col-span-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search staff..."
                className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-[#167D8D]"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#167D8D]"
            >
              <option value="All">All Roles</option>
              {roles.map((role) => (
                <option key={role.id} value={role.name}>
                  {role.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#167D8D]"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-500">
            Loading staff accounts...
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Staff Member</th>
                    <th className="px-5 py-3 font-semibold">Employee ID</th>
                    <th className="px-5 py-3 font-semibold">Role</th>
                    <th className="px-5 py-3 font-semibold">Department</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredStaff.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">{item.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.email}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{item.employeeId}</td>
                      <td className="px-5 py-4">
                        <RoleBadge role={item.role} />
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {item.department || "—"}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditModal(item)}
                            aria-label={`Edit ${item.name}`}
                            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => toggleStatus(item)}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                              item.status === "Active"
                                ? "border-rose-200 text-rose-700 hover:bg-rose-50"
                                : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            }`}
                          >
                            {item.status === "Active" ? "Deactivate" : "Activate"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 p-3 md:hidden">
              {filteredStaff.map((item) => (
                <div key={item.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-800">{item.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{item.employeeId}</p>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>

                  <div className="mt-3 space-y-2 text-xs text-slate-600">
                    <p className="flex items-center gap-2"><Mail size={14} />{item.email}</p>
                    <p className="flex items-center gap-2"><Phone size={14} />{item.phone || "Not provided"}</p>
                    <p className="flex items-center gap-2"><Building2 size={14} />{item.department || "No department assigned"}</p>
                    <RoleBadge role={item.role} />
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      onClick={() => toggleStatus(item)}
                      className="flex-1 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700"
                    >
                      {item.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredStaff.length === 0 && (
              <div className="px-5 py-12 text-center">
                <Users size={28} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  No staff accounts found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </>
        )}

        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          Showing {filteredStaff.length} of {staff.length} staff accounts
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 sm:p-6">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {editingId ? "Edit Staff Account" : "Create Staff Account"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {editingId
                    ? "Update the staff member's official information."
                    : "First select the type of staff member you want to add."}
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-5">
              <FormField label="Whom do you want to add?" required>
                <select
                  required
                  value={form.role}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      role: event.target.value as StaffRole | "",
                      departmentId: "",
                    })
                  }
                  className="form-input"
                >
                  <option value="">Select staff role</option>
                  {roles.map((role) => (
                    <option key={role.id} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </FormField>

              {form.role && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Full Name" required>
                      <input
                        required
                        value={form.name}
                        onChange={(event) =>
                          setForm({ ...form, name: event.target.value })
                        }
                        placeholder="Enter full name"
                        className="form-input"
                      />
                    </FormField>

                    <FormField label="Official Email" required>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                          setForm({ ...form, email: event.target.value })
                        }
                        placeholder="name@university.edu"
                        className="form-input"
                      />
                    </FormField>

                    <FormField label="Contact Number">
                      <input
                        value={form.phone}
                        onChange={(event) =>
                          setForm({ ...form, phone: event.target.value })
                        }
                        placeholder="Enter phone number"
                        className="form-input"
                      />
                    </FormField>

                    {requiresDepartment(form.role) && (
                      <FormField label="Assigned Department" required>
                        <select
                          required
                          value={form.departmentId}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              departmentId: event.target.value,
                            })
                          }
                          className="form-input"
                        >
                          <option value="">Select department</option>
                          {departments.map((department) => (
                            <option
                              key={department.id}
                              value={department.id}
                            >
                              {department.name}
                            </option>
                          ))}
                        </select>
                      </FormField>
                    )}

                    {!editingId && (
                      <FormField label="Initial Password" required>
                        <input
                          required
                          type="password"
                          minLength={8}
                          value={form.password}
                          onChange={(event) =>
                            setForm({ ...form, password: event.target.value })
                          }
                          placeholder="At least 8 characters"
                          className="form-input"
                        />
                      </FormField>
                    )}
                  </div>

                  {!editingId && (
                    <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-xs text-blue-800">
                      Employee ID will be generated automatically based on
                      the current academic year, semester, and staff role.
                    </div>
                  )}
                </>
              )}

              {error && (
                <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={saving}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !form.role}
                  className="rounded-lg bg-[#167D8D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#126B79] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: number;
  icon: ReactNode;
  color: "blue" | "green" | "rose" | "purple";
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    rose: "bg-rose-50 text-rose-700",
    purple: "bg-violet-50 text-violet-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">{label}</p>
        <div className={`rounded-lg p-2 ${styles[color]}`}>{icon}</div>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </span>
      {children}
    </label>
  );
}

function StatusBadge({ status }: { status: AccountStatus }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        status === "Active"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

function RoleBadge({ role }: { role: StaffRole }) {
  const styles: Record<StaffRole, string> = {
    "Department Admin": "bg-blue-50 text-blue-700",
    "Admission Officer": "bg-violet-50 text-violet-700",
    "Finance Officer": "bg-amber-50 text-amber-700",
    Instructor: "bg-cyan-50 text-cyan-700",
  };

  return (
    <span className={`inline-flex rounded-md px-2 py-1 text-[11px] font-semibold ${styles[role]}`}>
      {role}
    </span>
  );
}
