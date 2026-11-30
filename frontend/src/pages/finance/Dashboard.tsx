
import { useNavigate } from "react-router-dom";
import {
  ReceiptText,
  Wallet,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

const overview = [
  {
    label: "Fee Categories",
    value: "8",
    description: "Configured fee types",
    icon: ReceiptText,
  },
  {
    label: "Active Fee Plans",
    value: "2",
    description: "Academic fee schedules",
    icon: Wallet,
  },
  {
    label: "Current Academic Year",
    value: "2026",
    description: "Active configuration year",
    icon: CalendarDays,
  },
];

export default function FinanceDashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Finance Dashboard
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {overview.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {item.label}
                </p>
                <div className="rounded-lg bg-rose-50 p-2.5 text-rose-800">
                  <Icon size={20} />
                </div>
              </div>

              <p className="mt-4 text-2xl font-bold text-slate-800">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Fee Structure Management
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Configure university fees for upcoming academic semesters.
            </p>
          </div>

<button
  type="button"
  onClick={() => navigate("/finance/fee-structure")}
  className="inline-flex items-center justify-center gap-2 rounded-lg bg-rose-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-rose-900"
>
  Manage Fee Structure
  <ArrowRight size={17} />
</button>
        </div>
      </div>
    </div>
  );
}
