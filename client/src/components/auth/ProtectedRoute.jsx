import { Navigate, useLocation } from "react-router-dom";
import { getUserRole } from "../../utils/auth";
import { useAuthContext } from "../../store/authContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const location = useLocation();
  const { loading, isSignedIn, user } = useAuthContext();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-gray-50 px-6">
        <p className="text-sm font-medium text-gray-600">Checking access...</p>
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />;
  }

  if (allowedRoles?.length) {
    const role = getUserRole(user);

    if (!allowedRoles.includes(role)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
