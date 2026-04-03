import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./ui/Logo";
import Search from "./ui/Search";
import { getDashboardPathByRole, getUserRole } from "../utils/auth";
import { useAuthContext } from "../store/authContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isSignedIn, signOut } = useAuthContext();

  const role = getUserRole(user);
  const dashboardPath = getDashboardPathByRole(role) ?? "/unauthorized";

  const handleLogout = () => {
    signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 w-full border-b bg-white z-999">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <Link to="/">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium">
            <Link to="/courses" className="hover:text-gray-600 transition">
              Courses
            </Link>

            <div className="relative group">
              <button className="hover:text-gray-600 transition">Categories</button>
              <div className="absolute left-0 top-full h-4 w-full"></div>

              <div className="absolute left-0 top-full mt-4 w-205 rounded-2xl border border-gray-200 bg-white/95 backdrop-blur-sm shadow-2xl p-8 grid grid-cols-4 gap-8 opacity-0 invisible -translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="pr-2 border-r border-gray-100 last:border-r-0">
                  <h4 className="font-semibold mb-4 text-gray-900 tracking-wide">
                    Technology
                  </h4>

                  <ul className="space-y-3 text-sm text-gray-600 leading-6">
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Web Development
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Mobile App Development
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Data Science
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Artificial Intelligence
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Cyber Security
                    </li>
                  </ul>
                </div>

                <div className="px-2 border-r border-gray-100 last:border-r-0">
                  <h4 className="font-semibold mb-4 text-gray-900 tracking-wide">
                    Business
                  </h4>

                  <ul className="space-y-3 text-sm text-gray-600 leading-6">
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Digital Marketing
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Entrepreneurship
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Finance
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Management
                    </li>
                  </ul>
                </div>

                <div className="px-2 border-r border-gray-100 last:border-r-0">
                  <h4 className="font-semibold mb-4 text-gray-900 tracking-wide">
                    Design
                  </h4>

                  <ul className="space-y-3 text-sm text-gray-600 leading-6">
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      UI/UX Design
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Graphic Design
                    </li>
                    <li className="hover:text-black hover:translate-x-0.5 cursor-pointer transition-all duration-150">
                      Product Design
                    </li>
                  </ul>
                </div>

                <div className="space-y-4 pl-2">
                  <div className="rounded-xl overflow-hidden group cursor-pointer border border-gray-100 bg-white hover:shadow-md transition-shadow duration-200">
                    <img
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                      alt="course"
                      className="w-full h-27.5 object-cover group-hover:scale-105 transition duration-300"
                    />
                    <p className="text-sm font-medium px-3 py-2 text-gray-800 hover:text-black">
                      Full Stack Web Development
                    </p>
                  </div>

                  <div className="rounded-xl overflow-hidden group cursor-pointer border border-gray-100 bg-white hover:shadow-md transition-shadow duration-200">
                    <img
                      src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
                      alt="course"
                      className="w-full h-27.5 object-cover group-hover:scale-105 transition duration-300"
                    />
                    <p className="text-sm font-medium px-3 py-2 text-gray-800 hover:text-black">
                      UI/UX Design Masterclass
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a href="#" className="hover:text-gray-600 transition">
              About
            </a>

            <a href="#" className="hover:text-gray-600 transition">
              Contact
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block w-[320px]">
            <Search />
          </div>

          <div className="hidden md:flex items-center gap-4">
            {!isSignedIn ? (
              <>
                <Link
                  to="/sign-in"
                  className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 hover:shadow-lg hover:scale-105 active:scale-95 transition"
                >
                  Login
                </Link>

                <Link
                  to="/sign-up"
                  className="px-6 py-2 border border-black rounded-md hover:bg-black hover:text-white hover:shadow-lg hover:scale-105 active:scale-95 transition"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={dashboardPath}
                  className="px-6 py-2 border border-black rounded-md hover:bg-black hover:text-white hover:shadow-lg hover:scale-105 active:scale-95 transition"
                >
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 border border-black rounded-md hover:bg-black hover:text-white transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t px-6 py-4 space-y-4">
          <Search />

          <nav className="flex flex-col gap-3 font-medium">
            <Link to="/courses">Courses</Link>
            <a href="#">Categories</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
            {isSignedIn && <Link to={dashboardPath}>Dashboard</Link>}
          </nav>

          <div className="flex flex-col gap-3 pt-2">
            {!isSignedIn ? (
              <>
                <Link
                  to="/sign-in"
                  className="w-full px-6 py-2 bg-black text-white rounded-md text-center"
                >
                  Login
                </Link>

                <Link
                  to="/sign-up"
                  className="w-full px-6 py-2 border border-black rounded-md text-center"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full px-6 py-2 border border-black rounded-md text-center"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
