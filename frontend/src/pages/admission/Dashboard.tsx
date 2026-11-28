
import { Link } from "react-router-dom";
import {
  UserPlus,
  Users,
  ClipboardList,
  ArrowRight,
  GraduationCap,
  FilePlus2,
} from "lucide-react";

export default function AdmissionDashboard() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Admission Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Student registration and admission records.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          title="Student Registration"
          description="Register newly admitted students with their personal and academic information."
          icon={<UserPlus size={22} />}
          color="blue"
          link="/admission/students/add"
          action="Register Student"
        />

        <SummaryCard
          title="Student Directory"
          description="View and manage student admission records."
          icon={<Users size={22} />}
          color="teal"
          link="/admission/students"
          action="View Students"
        />

        <SummaryCard
          title="Admission Records"
          description="Access the registered student directory and review submitted student information."
          icon={<ClipboardList size={22} />}
          color="violet"
          link="/admission/records"
          action="View Records"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-700">
              <GraduationCap size={22} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800">
                Admission Responsibilities
              </h2>
              <p className="text-xs text-slate-500">
                Your primary operational tasks
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <Responsibility
              number="01"
              title="Register admitted students"
              description="Enter the student's official personal, contact and academic information."
            />
            <Responsibility
              number="02"
              title="Assign academic information"
              description="Select the appropriate department, program and admission details."
            />
            <Responsibility
              number="03"
              title="Maintain student records"
              description="Review student information and correct records when authorized."
            />
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="font-semibold text-slate-800">Quick Actions</h2>
          <p className="mt-1 text-xs text-slate-500">
            Common admission operations
          </p>

          <div className="mt-5 space-y-3">
            <QuickAction
              to="/admission/students/add"
              icon={<FilePlus2 size={19} />}
              title="Register New Student"
              description="Create a student record"
            />
            <QuickAction
              to="/admission/students"
              icon={<Users size={19} />}
              title="Student Directory"
              description="Find and review student records"
            />
          </div>
        </section>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-[#D8E9ED] bg-gradient-to-r from-[#EAF5F7] to-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-[#102E46]">
            Ready to register a student?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Start a new student admission record.
          </p>
        </div>

        <Link
          to="/admission/students/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D8D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#126B79]"
        >
          Register Student
          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

function SummaryCard({
  title,
  description,
  icon,
  color,
  link,
  action,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: "blue" | "teal" | "violet";
  link: string;
  action: string;
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    teal: "bg-teal-50 text-teal-700",
    violet: "bg-violet-50 text-violet-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className={`mb-4 inline-flex rounded-lg p-3 ${colors[color]}`}>
        {icon}
      </div>
      <h2 className="font-semibold text-slate-800">{title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
        {description}
      </p>
      <Link
        to={link}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#167D8D] hover:text-[#102E46]"
      >
        {action}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

function Responsibility({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
        {number}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function QuickAction({
  to,
  icon,
  title,
  description,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors hover:border-[#167D8D]/40 hover:bg-slate-50"
    >
      <div className="rounded-lg bg-[#EAF5F7] p-2.5 text-[#167D8D]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      <ArrowRight size={16} className="shrink-0 text-slate-400" />
    </Link>
  );
}
