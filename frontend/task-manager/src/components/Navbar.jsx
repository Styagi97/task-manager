import { useNavigate } from "react-router-dom";
import {
  FaTasks,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();

  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <FaTasks className="text-3xl text-blue-600" />

          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Task Manager
            </h1>

            <p className="text-xs text-gray-500">
              Productivity Dashboard
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">

            <FaUserCircle className="text-xl text-gray-600" />

            <span className="font-medium text-gray-700">
              {user?.name || "User"}
            </span>

          </div>

          <button
            onClick={handleLogout}
            className="
            flex items-center
            gap-2
            bg-red-500
            hover:bg-red-600
            text-white
            px-4
            py-2
            rounded-lg
            transition
            "
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;