
import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  BookOpen,
  ClipboardList,
  GraduationCap,
  CalendarDays,
  Wallet,
  Bus,
  History,
  ClipboardCheck,
  X,
  ChevronDown,
  Receipt,
  FileText,
  Users,
  Home,
} from "lucide-react";
import Logo from "./Logo";

interface StudentSidebarProps {
  open: boolean;
  onClose: () => void;
  studentName: string;
  studentNumber: string | null;
}

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        path: "/student/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "Particular Information",
        path: "/student/particular-information",
        icon: UserRound,
      },
    ],
  },
  {
    title: "ACADEMICS",
    items: [
      {
        label: "Course Registration",
        path: "/student/course-registration",
        icon: BookOpen,
        children: [
          {
            label: "Course Enrollment",
            path: "/student/course-registration",
            icon: BookOpen,
          },
          {
            label: "Enrolled Courses",
            path: "/student/course-registration/enrolled-courses",
            icon: ClipboardList,
          },
          {
            label: "Completed Courses",
            path: "/student/course-registration/completed-courses",
            icon: History,
          },
          {
            label: "Faculty Lists",
            path: "/student/course-registration/faculty-lists",
            icon: Users,
          },
          {
            label: "Schedule",
            path: "/student/course-registration/schedule",
            icon: CalendarDays,
          },
        ],
      },
      {
        label: "Semester Results",
        path: "/student/results",
        icon: GraduationCap,
      },
      {
        label: "Class Routine",
        path: "/student/class-routine",
        icon: CalendarDays,
      },
      {
        label: "Exam Routine",
        path: "/student/exam-routine",
        icon: ClipboardList,
      },
      {
        label: "Completed Courses",
        path: "/student/completed-courses",
        icon: History,
      },
    ],
  },
  {
    title: "STUDENT SERVICES",
    items: [
      {
        label: "Payment Information",
        path: "/student/payment",
        icon: Wallet,
        children: [
          {
            label: "Payment Home",
            path: "/student/payment",
            icon: Home,
          },
          {
            label: "Transactions",
            path: "/student/payment/transactions",
            icon: Receipt,
          },
          {
            label: "Other Fee Transactions",
            path: "/student/payment/other-fee-transactions",
            icon: FileText,
          },
        ],
      },
      {
        label: "Bus Schedule",
        path: "/student/bus-schedule",
        icon: Bus,
      },
      {
        label: "Course Evaluation (CIS)",
        path: "/student/cis",
        icon: ClipboardCheck,
      },
    ],
  },
];

export default function StudentSidebar({
  open,
  onClose,
  studentName,
  studentNumber,
}: StudentSidebarProps) {
  const location = useLocation();

  const [expanded, setExpanded] = useState<string[]>([]);

  useEffect(() => {
    const activeGroups = navigation.flatMap((group) =>
      group.items
        .filter(
          (item) =>
            item.children &&
            location.pathname.startsWith(item.path)
        )
        .map((item) => item.label)
    );

    setExpanded((previous) => [
      ...new Set([...previous, ...activeGroups]),
    ]);
  }, [location.pathname]);

  const toggleSection = (label: string) => {
    setExpanded((previous) =>
      previous.includes(label)
        ? previous.filter((item) => item !== label)
        : [...previous, label]
    );
  };

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#25445D] bg-[#102E46] transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 bg-[#0B1D33] px-6">
          <Logo light subtitle="STUDENT PORTAL" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-white/10 px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Signed in as
          </p>
          <p className="mt-2 text-sm font-bold text-white">
            {studentName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Student ID: {studentNumber ?? "—"}
          </p>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.15em] text-slate-400">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const hasChildren = Boolean(item.children);
                  const isExpanded = expanded.includes(item.label);
                  const isParentActive =
                    hasChildren &&
                    location.pathname.startsWith(item.path);

                  if (hasChildren) {
                    return (
                      <div key={item.label}>
                        <button
                          type="button"
                          onClick={() => toggleSection(item.label)}
                          aria-expanded={isExpanded}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
                            isParentActive
                              ? "bg-teal-500/15 font-semibold text-teal-300"
                              : "text-slate-300 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <Icon size={18} strokeWidth={1.8} />
                          <span className="flex-1">{item.label}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="ml-5 mt-1 space-y-1 border-l border-white/15 pl-3">
                            {item.children?.map((child) => {
                              const ChildIcon = child.icon;

                              return (
                                <NavLink
                                  key={child.path}
                                  to={child.path}
                                  end
                                  onClick={onClose}
                                  className={({ isActive }) =>
                                    `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs transition-colors ${
                                      isActive
                                        ? "bg-[#167D8D] font-semibold text-white"
                                        : "text-slate-400 hover:bg-white/10 hover:text-white"
                                    }`
                                  }
                                >
                                  <ChildIcon size={15} />
                                  <span>{child.label}</span>
                                </NavLink>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${
                          isActive
                            ? "bg-teal-500/15 font-semibold text-teal-300"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`
                      }
                    >
                      <Icon size={18} strokeWidth={1.8} />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 px-5 py-4">
          <p className="text-[11px] text-slate-400">
            University Student Portal
          </p>
        </div>
      </aside>
    </>
  );
}
