import { useEffect, useMemo, useState } from "react";
import {
  BookOpenCheck,
  CircleCheckBig,
  Clock3,
  Code2,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useAuthContext } from "../store/authContext";

const fallbackPhases = [
  { key: "onboarding", name: "Onboarding", status: "pending" },
  { key: "foundation", name: "Foundation", status: "pending" },
  { key: "project", name: "Project Phase", status: "pending" },
  { key: "capstone", name: "Capstone", status: "pending" },
];

const normalizeCourse = (course, index) => {
  if (typeof course === "string") {
    return {
      id: `legacy-course-${index + 1}`,
      title: course,
      progressPercentage: 0,
      currentPhase: "Not started",
      completedLessons: 0,
      totalLessons: 0,
      phases: fallbackPhases,
      isCompleted: false,
      isLegacy: true,
    };
  }

  return {
    id: course.id || `course-${index + 1}`,
    title: course.title || `Course ${index + 1}`,
    progressPercentage: Number(course.progressPercentage || 0),
    currentPhase: course.currentPhase || "Not started",
    completedLessons: Number(course.completedLessons || 0),
    totalLessons: Number(course.totalLessons || 0),
    phases: Array.isArray(course.phases) && course.phases.length ? course.phases : fallbackPhases,
    isCompleted: Boolean(course.isCompleted),
    isLegacy: false,
  };
};

const getPhaseStatusClasses = (status) => {
  const normalizedStatus = String(status || "pending").toLowerCase();

  if (normalizedStatus === "completed") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }

  if (normalizedStatus === "in-progress") {
    return "border-blue-200 bg-blue-50 text-blue-700";
  }

  return "border-slate-200 bg-slate-50 text-slate-600";
};

const StudentDashboard = () => {
  const { authorizedFetch } = useAuthContext();
  const [dashboardData, setDashboardData] = useState(null);
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [courseActionMessage, setCourseActionMessage] = useState("");
  const [isUpdatingCourse, setIsUpdatingCourse] = useState(false);

  const [code, setCode] = useState("console.log('Hello from student coding environment');");
  const [codeResult, setCodeResult] = useState("");
  const [runningCode, setRunningCode] = useState(false);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await authorizedFetch("/student/dashboard");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load dashboard");
        }

        const normalizedCourses = (data.enrolledCourses || []).map(normalizeCourse);
        setDashboardData({
          ...data,
          enrolledCourses: normalizedCourses,
        });

        if (normalizedCourses.length) {
          setSelectedCourseId((previous) => previous || normalizedCourses[0].id);
        }
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [authorizedFetch]);

  const selectedCourse = dashboardData?.enrolledCourses?.find(
    (course) => course.id === selectedCourseId
  );

  const updateSelectedCourseProgress = async () => {
    if (!selectedCourse) return;

    setIsUpdatingCourse(true);
    setCourseActionMessage("");

    try {
      const response = await authorizedFetch(
        `/student/courses/${selectedCourse.id}/progress`,
        {
          method: "PATCH",
          body: JSON.stringify({ action: "advance" }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update progress");
      }

      const normalizedCourses = (data.dashboard?.enrolledCourses || []).map(normalizeCourse);
      setDashboardData({
        ...data.dashboard,
        enrolledCourses: normalizedCourses,
      });
      setCourseActionMessage("Learning phase updated successfully.");
    } catch (updateError) {
      setCourseActionMessage(updateError.message);
    } finally {
      setIsUpdatingCourse(false);
    }
  };

  const generateCertificate = async () => {
    if (!selectedCourse) return;

    setCourseActionMessage("");

    try {
      const response = await authorizedFetch(
        `/student/courses/${selectedCourse.id}/certificate`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to generate certificate");
      }

      const certificate = data.certificate;
      const certificateText = [
        "COURSE COMPLETION CERTIFICATE",
        "",
        `Certificate ID: ${certificate.certificateId}`,
        `Student Name: ${certificate.studentName}`,
        `Course: ${certificate.courseTitle}`,
        `Issued At: ${new Date(certificate.issuedAt).toLocaleString()}`,
        "",
        certificate.message,
      ].join("\n");

      const blob = new Blob([certificateText], { type: "text/plain;charset=utf-8" });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${certificate.courseTitle.replace(/\s+/g, "_")}_certificate.txt`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(downloadUrl);

      setCourseActionMessage("Certificate generated and downloaded.");
    } catch (certificateError) {
      setCourseActionMessage(certificateError.message);
    }
  };

  const runCode = async () => {
    setRunningCode(true);
    setCodeResult("");

    try {
      const response = await authorizedFetch("/student/code/execute", {
        method: "POST",
        body: JSON.stringify({ code }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Code execution failed");
      }

      setCodeResult(data.result);
    } catch (runError) {
      setCodeResult(`Error: ${runError.message}`);
    } finally {
      setRunningCode(false);
    }
  };

  if (loading) {
    return <p className="py-10 text-gray-600">Loading student dashboard...</p>;
  }

  if (error) {
    return <p className="py-10 text-red-600">{error}</p>;
  }

  const output = dashboardData?.output || {};
  const enrolledCourses = dashboardData?.enrolledCourses || [];

  const statCards = useMemo(
    () => [
      {
        title: "Overall Progress",
        value: `${output.courseProgressPercentage || 0}%`,
        hint: "Average completion across enrolled courses",
        icon: Sparkles,
        accent: "from-cyan-500 to-blue-500",
      },
      {
        title: "Lessons Completed",
        value: `${output.completedVsPendingLessons?.completed || 0}`,
        hint: `${output.completedVsPendingLessons?.pending || 0} lessons pending`,
        icon: BookOpenCheck,
        accent: "from-emerald-500 to-teal-500",
      },
      {
        title: "Submission Status",
        value: output.assignmentSubmissionStatus || "N/A",
        hint: "Assignments and quizzes snapshot",
        icon: Trophy,
        accent: "from-orange-500 to-amber-500",
      },
    ],
    [output]
  );

  return (
    <section className="space-y-8">
      <article className="relative overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-r from-cyan-100 via-sky-50 to-emerald-100 p-6 shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-cyan-200/40 blur-2xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-700">
              <Sparkles size={14} /> Learning Journey
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Student Dashboard
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-700 sm:text-base">
              Stay consistent, complete phases faster, and graduate each course with a
              certificate.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-92">
            <div className="rounded-2xl border border-white/70 bg-white/70 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Active Courses</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{enrolledCourses.length}</p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/70 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Current Focus</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {output.recentLearningActivity || "No active learning"}
              </p>
            </div>
          </div>
        </div>
      </article>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card) => {
          const CardIcon = card.icon;

          return (
            <article
              key={card.title}
              className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">{card.title}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900">{card.value}</h3>
                </div>

                <div className={`rounded-xl bg-linear-to-br ${card.accent} p-2.5 text-white`}>
                  <CardIcon size={18} />
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-600">{card.hint}</p>
            </article>
          );
        })}
      </div>

      <div className="grid gap-5">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Recommended Next</h2>
          <p className="mt-1 text-sm text-slate-600">Pick one and keep your momentum high.</p>

          <ul className="mt-4 space-y-2">
            {(output.recommendedCourses || []).map((course) => (
              <li
                key={course}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2"
              >
                <span className="text-sm font-medium text-slate-800">{course}</span>
                <span className="text-xs font-semibold text-slate-500">Suggested</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Enrolled Courses</h2>
          <p className="mt-1 text-sm text-slate-600">Select a course to manage your phase tracker.</p>

          {enrolledCourses.length ? (
            <div className="mt-4 space-y-3">
              {enrolledCourses.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                    selectedCourseId === course.id
                      ? "border-cyan-300 bg-cyan-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">{course.title}</p>
                    <span className="text-xs font-semibold text-slate-500">
                      {course.progressPercentage}%
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-600">Current phase: {course.currentPhase}</p>

                  <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
                    <div
                      className="h-2 rounded-full bg-slate-800 transition-all"
                      style={{ width: `${course.progressPercentage}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 px-3 py-6 text-center text-sm text-slate-500">
              No enrolled courses found yet.
            </p>
          )}
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Learning Phase Tracker</h2>

          {selectedCourse ? (
            <>
              <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">{selectedCourse.title}</p>
                <p className="mt-1 text-xs text-slate-600">
                  {selectedCourse.completedLessons}/{selectedCourse.totalLessons} lessons complete
                </p>
              </div>

              {selectedCourse.isLegacy && (
                <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
                  This course was loaded from legacy data. Restart backend to enable full
                  phase tracking and certificate generation.
                </p>
              )}

              <ul className="mt-4 space-y-2 text-sm">
                {selectedCourse.phases.map((phase) => {
                  const normalizedStatus = String(phase.status || "pending").toLowerCase();
                  const isDone = normalizedStatus === "completed";

                  return (
                    <li
                      key={phase.key}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2"
                    >
                      <span className="font-medium text-slate-800">{phase.name}</span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${getPhaseStatusClasses(
                          phase.status
                        )}`}
                      >
                        {isDone ? <CircleCheckBig size={12} /> : <Clock3 size={12} />}
                        {phase.status}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={updateSelectedCourseProgress}
                  disabled={
                    isUpdatingCourse ||
                    selectedCourse.isCompleted ||
                    selectedCourse.isLegacy
                  }
                  className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUpdatingCourse ? "Updating..." : "Advance Learning Phase"}
                </button>

                <button
                  type="button"
                  onClick={generateCertificate}
                  disabled={!selectedCourse.isCompleted || selectedCourse.isLegacy}
                  className="rounded-xl border border-slate-900 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Generate Certificate
                </button>
              </div>

              {courseActionMessage && (
                <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  {courseActionMessage}
                </p>
              )}
            </>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 px-3 py-6 text-center text-sm text-slate-500">
              Select a course to view progress details.
            </p>
          )}
        </article>
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-800 bg-linear-to-br from-slate-900 via-slate-900 to-slate-800 p-6 text-white shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-white">
              <Code2 size={18} /> Online Coding Environment
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Execute JavaScript snippets and test ideas in real time.
            </p>
          </div>
          <span className="rounded-full border border-slate-600 px-3 py-1 text-xs font-semibold text-slate-300">
            Student Only
          </span>
        </div>

        <textarea
          value={code}
          onChange={(event) => setCode(event.target.value)}
          className="mt-4 h-52 w-full rounded-xl border border-slate-700 bg-slate-950/70 p-3 font-mono text-sm text-slate-100 outline-none focus:border-cyan-400"
        />

        <button
          type="button"
          onClick={runCode}
          disabled={runningCode}
          className="mt-4 rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-slate-900 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {runningCode ? "Running..." : "Run Code"}
        </button>

        <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-700 bg-black/40 p-4 text-sm text-emerald-200">
          {codeResult || "Output will appear here."}
        </pre>
      </article>
    </section>
  );
};

export default StudentDashboard;
