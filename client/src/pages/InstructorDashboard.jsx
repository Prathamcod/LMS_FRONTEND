import { useEffect, useState } from "react";
import {
  Activity,
  BadgeDollarSign,
  BookPlus,
  GraduationCap,
  Layers3,
  Users,
} from "lucide-react";
import { useAuthContext } from "../store/authContext";

const InstructorDashboard = () => {
  const { authorizedFetch } = useAuthContext();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    assignmentsCount: 0,
  });
  const [createStatus, setCreateStatus] = useState("");

  const loadDashboard = async () => {
    try {
      const response = await authorizedFetch("/instructor/dashboard");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load dashboard");
      }

      setDashboardData(data);
      setError("");
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const onCreateCourse = async (event) => {
    event.preventDefault();
    setCreateStatus("");

    try {
      const response = await authorizedFetch("/instructor/courses", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          assignmentsCount: Number(formData.assignmentsCount || 0),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create course");
      }

      setCreateStatus("Course created successfully");
      setFormData({ title: "", description: "", imageUrl: "", assignmentsCount: 0 });
      await loadDashboard();
    } catch (createError) {
      setCreateStatus(createError.message);
    }
  };

  if (loading) {
    return <p className="py-10 text-gray-600">Loading instructor dashboard...</p>;
  }

  if (error) {
    return <p className="py-10 text-red-600">{error}</p>;
  }

  const output = dashboardData?.output || {};
  const instructorCourses = dashboardData?.courses || [];

  return (
    <section className="space-y-8">
      <article className="relative overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-r from-orange-100 via-amber-50 to-rose-100 p-6 shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-amber-200/40 blur-2xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
              <GraduationCap size={14} /> Teaching Center
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Instructor Dashboard
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-700 sm:text-base">
              Build courses, monitor learner engagement, and grow your teaching impact.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-92">
            <div className="rounded-2xl border border-white/70 bg-white/70 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Course Library</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{instructorCourses.length}</p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/70 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">Pending Tasks</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{output.assignmentPending || 0}</p>
            </div>
          </div>
        </div>
      </article>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Total Courses</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">{output.totalCourses || 0}</h3>
            </div>
            <div className="rounded-xl bg-linear-to-br from-indigo-500 to-blue-500 p-2.5 text-white">
              <Layers3 size={18} />
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-600">Published and in-progress courses.</p>
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Total Students</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">{output.totalStudents || 0}</h3>
            </div>
            <div className="rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 p-2.5 text-white">
              <Users size={18} />
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-600">Learners enrolled across your courses.</p>
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:col-span-2 xl:col-span-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Earnings</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">${output.earningsSummary || 0}</h3>
            </div>
            <div className="rounded-xl bg-linear-to-br from-orange-500 to-amber-500 p-2.5 text-white">
              <BadgeDollarSign size={18} />
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-600">Estimated revenue from your portfolio.</p>
        </article>
      </div>

      <div className="grid gap-5">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Activity size={18} /> Recent Activity
          </h2>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">Student Activity</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{output.recentStudentActivity || 0}</p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">Assignments Pending</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{output.assignmentPending || 0}</p>
            </div>
          </div>
        </article>
      </div>

      <div className="grid gap-5 xl:grid-cols-5">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3">
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-slate-900">
            <BookPlus size={18} /> Add New Course
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Create a new course and it appears instantly in your course library.
          </p>

          <form onSubmit={onCreateCourse} className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="title" className="text-sm font-medium text-slate-700">
                Course Title
              </label>
              <input
                id="title"
                name="title"
                value={formData.title}
                onChange={onChange}
                placeholder="Course title"
                required
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-700"
              />
            </div>

            <div>
              <label htmlFor="assignmentsCount" className="text-sm font-medium text-slate-700">
                Assignments Count
              </label>
              <input
                id="assignmentsCount"
                name="assignmentsCount"
                value={formData.assignmentsCount}
                onChange={onChange}
                type="number"
                min={0}
                placeholder="0"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-700"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="imageUrl" className="text-sm font-medium text-slate-700">
                Course Image URL
              </label>
              <input
                id="imageUrl"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={onChange}
                placeholder="https://example.com/course-cover.jpg"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-700"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="description" className="text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={onChange}
                placeholder="Course description"
                className="mt-1 min-h-28 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-700"
              />
            </div>

            <button
              type="submit"
              className="md:col-span-2 rounded-xl bg-slate-900 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-800"
            >
              Create Course
            </button>
          </form>

          {createStatus && (
            <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
              {createStatus}
            </p>
          )}
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">My Courses</h2>
          <p className="mt-1 text-sm text-slate-600">Latest courses you have created.</p>

          {instructorCourses.length ? (
            <ul className="mt-4 space-y-3">
              {instructorCourses.slice(0, 6).map((course) => (
                <li key={course._id} className="rounded-xl border border-slate-200 p-3">
                  <div className="flex items-start gap-3">
                    {course.imageUrl ? (
                      <img
                        src={course.imageUrl}
                        alt={course.title}
                        className="h-14 w-22 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-22 items-center justify-center rounded-lg bg-slate-100 text-xl font-bold text-slate-500">
                        {String(course.title || "C").charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-slate-900">{course.title}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Assignments: {course.assignmentsCount || 0} • Enrolled: {course.enrolledStudents || 0}
                      </p>
                      {course.description ? (
                        <p className="mt-1 text-xs text-slate-600">{course.description}</p>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 px-3 py-6 text-center text-sm text-slate-500">
              No courses yet. Create your first course from this dashboard.
            </p>
          )}
        </article>
      </div>
    </section>
  );
};

export default InstructorDashboard;
