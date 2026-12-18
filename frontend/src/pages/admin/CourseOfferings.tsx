
import { useEffect, useState } from "react";
import {
  ClipboardCheck,
  RefreshCw,
  Search,
  CheckCircle,
  XCircle,
  Send,
  CalendarDays,
  Users,
  Clock,
  X,
} from "lucide-react";

type Faculty = {
  faculty_number: string;
  designation?: string;
  user?: {
    name: string;
    email: string;
  };
};

type Assignment = {
  faculty?: Faculty;
};

type ClassRoutine = {
  day_of_week: string;
  start_time: string;
  end_time: string;
  room?: string;
};

type Section = {
  id: number;
  section_name: string;
  capacity: number;
  room?: string;
  assignments: Assignment[];
  class_routines: ClassRoutine[];
};

type Offering = {
  id: number;
  status: string;
  submitted_at?: string;
  reviewed_at?: string;
  published_at?: string;
  review_note?: string;
  course: {
    course_code: string;
    course_title: string;
    credit_hours: number;
    course_type?: string;
  };
  department: {
    name: string;
    code: string;
  };
  semester: {
    name: string;
    academicYear?: {
      name: string;
    };
  };
  creator?: {
    name: string;
  };
  reviewer?: {
    name: string;
  };
  sections: Section[];
};

type Statistics = {
  total: number;
  submitted: number;
  approved: number;
  rejected: number;
  published: number;
};

const emptyStatistics: Statistics = {
  total: 0,
  submitted: 0,
  approved: 0,
  rejected: 0,
  published: 0,
};

const statusStyles: Record<string, string> = {
  draft: "bg-slate-100 text-slate-600",
  submitted: "bg-amber-100 text-amber-700",
  approved: "bg-blue-100 text-blue-700",
  rejected: "bg-red-100 text-red-700",
  published: "bg-green-100 text-green-700",
};

export default function CourseOfferings() {
  const [offerings, setOfferings] = useState<Offering[]>([]);
  const [statistics, setStatistics] =
    useState<Statistics>(emptyStatistics);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const [rejectingOffering, setRejectingOffering] =
    useState<Offering | null>(null);
  const [reviewNote, setReviewNote] = useState("");

  const getHeaders = () => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("XSRF-TOKEN="))
      ?.split("=")[1];

    return {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
      ...(token ? { "X-XSRF-TOKEN": decodeURIComponent(token) } : {}),
    };
  };

  const loadOfferings = async () => {
    setLoading(true);
    setError("");

    try {
      const query =
        statusFilter === "all"
          ? ""
          : `?status=${encodeURIComponent(statusFilter)}`;

      const response = await fetch(
        `/api/admin/course-offerings${query}`,
        {
          headers: getHeaders(),
          credentials: "same-origin",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to load course offerings.");
      }

      const data = await response.json();

      setOfferings(data.offerings ?? []);
      setStatistics(data.statistics ?? emptyStatistics);
    } catch (error) {
      console.error(error);
      setError("Unable to load course offerings. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOfferings();
  }, [statusFilter]);

  const filteredOfferings = offerings.filter((offering) => {
    const query = search.toLowerCase();

    return [
      offering.course.course_code,
      offering.course.course_title,
      offering.department.name,
      offering.department.code,
      offering.semester.name,
      offering.status,
    ].some((value) => value?.toLowerCase().includes(query));
  });

  const updateOffering = async (
    offering: Offering,
    action: "approve" | "reject" | "publish",
    note?: string
  ) => {
    setProcessingId(offering.id);
    setError("");

    try {
      const response = await fetch(
        `/admin/course-offerings/${offering.id}/${action}`,
        {
          method: "PATCH",
          headers: {
            ...getHeaders(),
            ...(note ? { "Content-Type": "application/json" } : {}),
          },
          credentials: "same-origin",
          ...(note ? { body: JSON.stringify({ review_note: note }) } : {}),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `Unable to ${action} this offering.`
        );
      }

      setRejectingOffering(null);
      setReviewNote("");
      await loadOfferings();
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const openRejectDialog = (offering: Offering) => {
    setRejectingOffering(offering);
    setReviewNote("");
  };

  const submitRejection = () => {
    if (!rejectingOffering) return;

    if (reviewNote.trim().length < 5) {
      alert("Please enter a review note of at least 5 characters.");
      return;
    }

    updateOffering(rejectingOffering, "reject", reviewNote.trim());
  };

  const statisticCards = [
    { label: "Total Offerings", value: statistics.total, color: "text-[#102E46]" },
    { label: "Submitted", value: statistics.submitted, color: "text-amber-600" },
    { label: "Approved", value: statistics.approved, color: "text-blue-600" },
    { label: "Rejected", value: statistics.rejected, color: "text-red-600" },
    { label: "Published", value: statistics.published, color: "text-green-600" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#102E46]">
            Course Offerings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review departmental offerings and manage publication.
          </p>
        </div>

        <button
          onClick={loadOfferings}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {statisticCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-medium text-slate-500">
              {card.label}
            </p>
            <p className={`mt-2 text-2xl font-bold ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Directory */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-[#102E46]">
              Offering Directory
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredOfferings.length} offerings found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search offerings..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#167D8D] sm:w-60"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#167D8D]"
            >
              <option value="all">All statuses</option>
              <option value="submitted">Submitted</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <p className="py-12 text-center text-sm text-slate-500">
            Loading course offerings...
          </p>
        ) : filteredOfferings.length === 0 ? (
          <div className="py-12 text-center">
            <ClipboardCheck
              size={34}
              className="mx-auto text-slate-300"
            />
            <p className="mt-3 text-sm font-semibold text-slate-600">
              No course offerings found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try another search or status filter.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {filteredOfferings.map((offering) => (
              <div
                key={offering.id}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                {/* Offering header */}
                <div className="flex flex-col gap-4 bg-slate-50 p-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-[#102E46]">
                        {offering.course.course_code}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          statusStyles[offering.status] ??
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {offering.status}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-700">
                      {offering.course.course_title}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span>{offering.department.name} ({offering.department.code})</span>
                      <span>
                        {offering.semester.name}
                        {offering.semester.academicYear?.name
                          ? ` · ${offering.semester.academicYear.name}`
                          : ""}
                      </span>
                      <span>
                        {Number(offering.course.credit_hours)} credits
                      </span>
                      <span>
                        Submitted by: {offering.creator?.name ?? "—"}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {offering.status === "submitted" && (
                      <>
                        <button
                          disabled={processingId === offering.id}
                          onClick={() => {
                            if (
                              window.confirm(
                                `Approve ${offering.course.course_code}?`
                              )
                            ) {
                              updateOffering(offering, "approve");
                            }
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#167D8D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#126b79] disabled:opacity-50"
                        >
                          <CheckCircle size={15} />
                          Approve
                        </button>

                        <button
                          disabled={processingId === offering.id}
                          onClick={() => openRejectDialog(offering)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                        >
                          <XCircle size={15} />
                          Reject
                        </button>
                      </>
                    )}

                    {offering.status === "approved" && (
                      <button
                        disabled={processingId === offering.id}
                        onClick={() => {
                          if (
                            window.confirm(
                              `Publish ${offering.course.course_code}? Students will be able to see this offering.`
                            )
                          ) {
                            updateOffering(offering, "publish");
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                      >
                        <Send size={15} />
                        Publish
                      </button>
                    )}

                    {processingId === offering.id && (
                      <span className="self-center text-xs text-slate-500">
                        Processing...
                      </span>
                    )}
                  </div>
                </div>

                {/* Sections */}
                <div className="space-y-4 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#102E46]">
                    <Users size={17} />
                    Sections ({offering.sections.length})
                  </div>

                  {offering.sections.length === 0 ? (
                    <p className="text-sm text-slate-400">
                      No sections added.
                    </p>
                  ) : (
                    <div className="grid gap-3 xl:grid-cols-2">
                      {offering.sections.map((section) => (
                        <div
                          key={section.id}
                          className="rounded-lg border border-slate-200 p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-semibold text-[#102E46]">
                              Section {section.section_name}
                            </h4>
                            <span className="text-xs text-slate-500">
                              Capacity: {section.capacity}
                            </span>
                          </div>

                          <p className="mt-2 text-xs text-slate-500">
                            Room: {section.room || "Not specified"}
                          </p>

                          <div className="mt-3">
                            <p className="text-xs font-semibold text-slate-600">
                              Assigned Instructor
                            </p>

                            {section.assignments.length === 0 ? (
                              <p className="mt-1 text-xs text-red-500">
                                No instructor assigned
                              </p>
                            ) : (
                              section.assignments.map((assignment, index) => (
                                <div key={index} className="mt-1 text-sm text-slate-700">
                                  {assignment.faculty?.user?.name ?? "Unknown"}
                                  {assignment.faculty?.designation
                                    ? ` · ${assignment.faculty.designation}`
                                    : ""}
                                  <p className="text-xs text-slate-400">
                                    {assignment.faculty?.faculty_number ?? ""}
                                    {assignment.faculty?.user?.email
                                      ? ` · ${assignment.faculty.user.email}`
                                      : ""}
                                  </p>
                                </div>
                              ))
                            )}
                          </div>

                          <div className="mt-3 border-t border-slate-100 pt-3">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                              <CalendarDays size={14} />
                              Class Schedule
                            </p>

                            {section.class_routines.length === 0 ? (
                              <p className="mt-2 text-xs text-slate-400">
                                No schedule added.
                              </p>
                            ) : (
                              <div className="mt-2 space-y-2">
                                {section.class_routines.map((routine, index) => (
                                  <div
                                    key={index}
                                    className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600"
                                  >
                                    <span className="font-medium">
                                      {routine.day_of_week}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <Clock size={12} />
                                      {routine.start_time} – {routine.end_time}
                                    </span>
                                    <span>Room: {routine.room || section.room || "—"}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {offering.review_note && (
                    <div className="rounded-lg border border-red-100 bg-red-50 p-3">
                      <p className="text-xs font-semibold text-red-700">
                        Review Note
                      </p>
                      <p className="mt-1 text-sm text-red-600">
                        {offering.review_note}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rejection dialog */}
      {rejectingOffering && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-[#102E46]">
                  Reject Course Offering
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {rejectingOffering.course.course_code} ·{" "}
                  {rejectingOffering.course.course_title}
                </p>
              </div>

              <button
                onClick={() => setRejectingOffering(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <label className="mt-5 block text-sm font-medium text-slate-700">
              Review note
            </label>
            <textarea
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              rows={4}
              maxLength={2000}
              placeholder="Explain why this offering is being rejected..."
              className="mt-2 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/10"
            />

            <p className="mt-1 text-right text-xs text-slate-400">
              {reviewNote.length}/2000 characters
            </p>

            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setRejectingOffering(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={submitRejection}
                disabled={processingId === rejectingOffering.id}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
