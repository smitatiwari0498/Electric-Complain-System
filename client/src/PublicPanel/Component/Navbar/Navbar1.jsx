// Components/Navbar/Navbar1.jsx (After Login)
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar1 = () => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const getNavLinkClass = ({ isActive }) =>
    isActive
      ? "px-3 py-1 bg-blue-600 text-white rounded"
      : "px-3 py-1 hover:text-blue-600";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/userAdminLogin");
  };

  return (
    <nav className="w-full bg-gray-100 border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center h-12 text-sm font-medium text-gray-800 space-x-2">
          <li>
            <NavLink to="/dashboard" className={getNavLinkClass}>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/register-complaint" className={getNavLinkClass}>
              Register Complaint
            </NavLink>
          </li>

          <li>
            <NavLink to="/my-complaints" className={getNavLinkClass}>
              My Complaints
            </NavLink>
          </li>

          <li>
            <NavLink to="/track-complaint" className={getNavLinkClass}>
              Track Complaint
            </NavLink>
          </li>

          <li className="relative">
            <button
              type="button"
              onClick={() => setIsProfileMenuOpen((prev) => !prev)}
              className="px-3 py-1 hover:text-blue-600"
            >
              Profile
            </button>

            {isProfileMenuOpen && (
              <ul className="absolute top-10 left-0 w-40 bg-white border border-gray-300 rounded shadow">
                <li>
                  <NavLink
                    to="/profile/view"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsProfileMenuOpen(false)}
                  >
                    View Profile
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/profile/edit"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsProfileMenuOpen(false)}
                  >
                    Edit Profile
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          <li className="ml-auto">
            <button
              onClick={handleLogout}
              className="px-3 py-1 text-red-600 hover:text-red-700"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar1;
