import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Categories from "./pages/Categories";
import CTASection from "./pages/CTASection";
import CourseDetails from "./pages/CourseDetails";
import CoursePage from "./pages/CoursePage";
import HowItWorks from "./pages/HowItWorks";
import MainSection from "./pages/MainSection";
import AdminDashboard from "./pages/AdminDashboard";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import StudentDashboard from "./pages/StudentDashboard";
import Trending from "./pages/Trending";
import Unauthorized from "./pages/Unauthorized";
import WhyChoose from "./pages/WhyChoose";
import InstructorDashboard from "./pages/InstructorDashboard";
import { Navigate, Route, Routes } from "react-router-dom";
import { getDashboardPathByRole, getUserRole } from "./utils/auth";
import { useAuthContext } from "./store/authContext";

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <main>
        <MainSection />
        <Trending />
        <Categories />
        <WhyChoose />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

const CoursesListingPage = () => {
  return (
    <div>
      <Navbar />
      <main>
        <CoursePage />
      </main>
      <Footer />
    </div>
  );
};

const CourseDetailsPage = () => {
  return (
    <div>
      <Navbar />
      <main>
        <CourseDetails />
      </main>
      <Footer />
    </div>
  );
};

const DashboardRedirect = () => {
  const { loading, user } = useAuthContext();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-gray-50 px-6">
        <p className="text-sm font-medium text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  const role = getUserRole(user);
  const dashboardPath = getDashboardPathByRole(role);

  if (!dashboardPath) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Navigate to={dashboardPath} replace />;
};

const DashboardShell = ({ children }) => {
  return (
    <div>
      <Navbar />
      <main className="px-6 pb-16 bg-gray-50 min-h-screen">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/courses" element={<CoursesListingPage />} />
      <Route path="/courses/:id" element={<CourseDetailsPage />} />

      <Route path="/sign-in/*" element={<SignInPage />} />
      <Route path="/sign-up/*" element={<SignUpPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRedirect />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student-dashboard"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardShell>
              <StudentDashboard />
            </DashboardShell>
          </ProtectedRoute>
        }
      />

      <Route
        path="/instructor-dashboard"
        element={
          <ProtectedRoute allowedRoles={["instructor"]}>
            <DashboardShell>
              <InstructorDashboard />
            </DashboardShell>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardShell>
              <AdminDashboard />
            </DashboardShell>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
