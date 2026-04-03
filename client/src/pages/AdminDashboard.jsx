import { useEffect, useState } from "react";
import { useAuthContext } from "../store/authContext";

const AdminDashboard = () => {
  const { authorizedFetch } = useAuthContext();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const response = await authorizedFetch("/admin/dashboard");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load admin dashboard");
        }

        setStats(data.output);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    };

    loadAdminData();
  }, [authorizedFetch]);

  if (loading) {
    return <p className="py-10 text-gray-600">Loading admin dashboard...</p>;
  }

  if (error) {
    return <p className="py-10 text-red-600">{error}</p>;
  }

  return (
    <section>
      <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Owner-only access for platform-level user and course management.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Users</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">{stats?.totalUsers || 0}</h3>
        </article>

        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Courses</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">{stats?.totalCourses || 0}</h3>
        </article>

        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Instructors</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {stats?.totalInstructors || 0}
          </h3>
        </article>

        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending Reports</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">0</h3>
        </article>
      </div>
    </section>
  );
};

export default AdminDashboard;
