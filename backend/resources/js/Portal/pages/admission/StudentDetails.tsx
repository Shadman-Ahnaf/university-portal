
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, UserRound, GraduationCap, MapPin, Phone, Mail } from "lucide-react";

interface Student {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email: string;
  presentAddress: string;
  permanentAddress: string;
  department: string;
  program: string;
  admissionDate: string;
  admissionTerm: string;
  level: string;
  semester: string;
  username: string;
  status: "Active" | "Inactive";
  createdAt: string;
}

export default function StudentDetails() {
  const { studentId } = useParams();

  const student = useMemo(() => {
    try {
      const savedStudents = JSON.parse(
        localStorage.getItem("admission-students") || "[]"
      ) as Student[];

      return savedStudents.find((item) => item.id === studentId);
    } catch {
      return undefined;
    }
  }, [studentId]);

  if (!student) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold text-slate-800">
          Student record not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This student record is unavailable.
        </p>
        <Link
          to="/admission/students"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#167D8D] px-4 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft size={16} />
          Back to Student Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/admission/students"
            className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#167D8D]"
          >
            <ArrowLeft size={16} />
            Back to Students
          </Link>
          <h1 className="text-2xl font-bold text-slate-800">
            Student Details
          </h1>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            student.status === "Active"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {student.status}
        </span>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-50 text-[#167D8D]">
            <UserRound size={38} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {student.name || `${student.firstName} ${student.lastName}`}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Student ID: {student.id}
            </p>
            <p className="mt-1 text-sm font-medium text-[#167D8D]">
              {student.program}
            </p>
          </div>
        </div>
      </section>

      <DetailSection title="Personal Information" icon={<UserRound size={18} />}>
        <Detail label="First Name" value={student.firstName} />
        <Detail label="Last Name" value={student.lastName} />
        <Detail label="Date of Birth" value={student.dateOfBirth} />
        <Detail label="Gender" value={student.gender} />
        <Detail label="Student ID" value={student.id} />
      </DetailSection>

      <DetailSection title="Contact Information" icon={<Phone size={18} />}>
        <Detail label="Phone Number" value={student.phone} />
        <Detail label="Email Address" value={student.email} />
        <Detail label="Present Address" value={student.presentAddress} />
        <Detail label="Permanent Address" value={student.permanentAddress} />
      </DetailSection>

      <DetailSection title="Academic Information" icon={<GraduationCap size={18} />}>
        <Detail label="Department" value={student.department} />
        <Detail label="Program" value={student.program} />
        <Detail label="Admission Date" value={student.admissionDate} />
        <Detail label="Admission Term" value={student.admissionTerm} />
        <Detail label="Level" value={student.level} />
        <Detail label="Semester" value={student.semester} />
      </DetailSection>

      <DetailSection title="Account Information" icon={<Mail size={18} />}>
        <Detail label="Username" value={student.username} />
        <Detail label="Account Status" value={student.status} />
        <Detail
          label="Registration Date"
          value={
            student.createdAt
              ? new Date(student.createdAt).toLocaleDateString()
              : "—"
          }
        />
      </DetailSection>
    </div>
  );
}

function DetailSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4">
        <span className="text-[#167D8D]">{icon}</span>
        <h3 className="font-semibold text-slate-800">{title}</h3>
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-slate-700">
        {value || "—"}
      </p>
    </div>
  );
}
