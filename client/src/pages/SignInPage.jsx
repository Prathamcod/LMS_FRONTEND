import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuthContext } from "../store/authContext";
import { getDashboardPathByRole, getUserRole, validRoles } from "../utils/auth";
import Navbar from "../components/Navbar";

const SignInPage = () => {
  const { loading, isSignedIn, user, signIn } = useAuthContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const currentRole = getUserRole(user);
  const dashboardPath = getDashboardPathByRole(currentRole);

  if (!loading && isSignedIn) {
    return <Navigate to={dashboardPath || "/unauthorized"} replace />;
  }

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const signedInUser = await signIn(formData);
      const signedInRole = getUserRole(signedInUser);
      const signedInDashboardPath = getDashboardPathByRole(signedInRole);
      navigate(signedInDashboardPath || "/unauthorized", { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="px-6 py-10 grid place-items-center">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">Sign In</h1>
          <p className="mt-2 text-sm text-gray-600">
            Login using your student, instructor, or admin account.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={onChange}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
              />
            </div>

            <div>
              <label
                className="text-sm font-medium text-gray-700"
                htmlFor="password"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={onChange}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
              />
            </div>

            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-black px-4 py-2 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-4 text-sm text-gray-600">
            New here?{" "}
            <Link to="/sign-up" className="font-semibold text-black hover:underline">
              Create account
            </Link>
          </p>

          <p className="mt-4 text-xs text-gray-500">
            Valid roles in this system: {validRoles.join(", ")}.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
