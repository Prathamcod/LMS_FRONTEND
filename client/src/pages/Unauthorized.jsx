import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 grid place-items-center">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">Access Denied</h1>
        <p className="mt-3 text-gray-600">
          You do not have permission to access this page with your current role.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-xl bg-black px-6 py-2.5 font-semibold text-white hover:bg-gray-800 transition"
        >
          Go to My Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
