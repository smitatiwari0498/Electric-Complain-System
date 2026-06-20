import axios from "axios";
import { useEffect, useState } from "react";
import { FaSearch, FaBars, FaUserShield, FaUserTie, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const TopNavbar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [fontSize, setFontSize] = useState(16);
  const [language, setLanguage] = useState("English");
  const [searchText, setSearchText] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return;
    }

    axios.get("http://localhost:5000/user/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      setUser(res.data.user);
    })
    .catch((e) => {
      console.log(e);
    });
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatTime = (date) =>
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

  const handleSearch = () => {
    if (!searchText.trim()) return;
    alert(`Searching for: ${searchText}`);
    setSearchText("");
  };

  const getDashboardData = () => {
    if (!user) return null;
    const role = user.role?.toLowerCase();
    if (role === "admin") {
      return { path: "/admin-dashboard", icon: <FaUserShield size={20} /> };
    } else if (role === "staff") {
      return { path: "/staff-dashboard", icon: <FaUserTie size={20} /> };
    } else {
      return { path: "/user-dashboard", icon: <FaUserCircle size={20} /> };
    }
  };

  const dashboard = getDashboardData();
  const fontButtonClass = "hover:text-gray-200 transition-colors font-bold px-1";

  return (
    <nav className="relative w-full bg-[#2B6CB0] text-white px-4 py-2">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="text-xs sm:text-sm font-medium">
          {formatDate(currentTime)} | {formatTime(currentTime)}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="px-3 py-1 pr-9 rounded-2xl bg-white text-black outline-none text-sm w-48 focus:w-64 transition-all"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#2B6CB0]"
            >
              <FaSearch />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex gap-2 text-sm border-r border-white/30 pr-4">
              <button
                onClick={() => setFontSize((size) => Math.max(size - 2, 12))}
                className={fontButtonClass}
              >
                A-
              </button>
              <button onClick={() => setFontSize(16)} className={fontButtonClass}>
                A
              </button>
              <button
                onClick={() => setFontSize((size) => Math.min(size + 2, 20))}
                className={fontButtonClass}
              >
                A+
              </button>
            </div>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent border border-white/50 rounded px-1 py-1 text-sm outline-none cursor-pointer"
            >
              <option className="text-black">English</option>
              <option className="text-black">Hindi</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            {user == null ? (
              <Link to="/userAdminLogin">
                <button className="bg-white text-[#2B6CB0] py-1 px-5 rounded-full text-sm font-bold hover:bg-gray-100 transition-colors">
                  Login
                </button>
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                {dashboard && (
                  <Link
                    to={dashboard.path}
                    className="bg-white text-[#2B6CB0] p-2 rounded-full hover:bg-gray-100 transition-all flex items-center justify-center shadow-md"
                    title="Dashboard"
                  >
                    {dashboard.icon}
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all flex items-center justify-center shadow-md"
                  title="Logout"
                >
                  <FaSignOutAlt size={18} />
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          className="md:hidden text-xl p-1"
          onClick={() => setIsDropdownOpen((open) => !open)}
        >
          <FaBars />
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isDropdownOpen ? "max-h-80 opacity-100 mt-3" : "max-h-0 opacity-0"
        } bg-[#23588f] rounded-lg`}
      >
        <div className="p-4 flex flex-col gap-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white text-black outline-none text-sm"
            />
            <button
              onClick={handleSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2B6CB0]"
            >
              <FaSearch />
            </button>
          </div>

          <div className="flex justify-between items-center bg-black/10 p-2 rounded-lg">
            <div className="flex gap-4">
              <button onClick={() => setFontSize((size) => Math.max(size - 2, 12))}>
                A-
              </button>
              <button onClick={() => setFontSize(16)}>A</button>
              <button onClick={() => setFontSize((size) => Math.min(size + 2, 20))}>
                A+
              </button>
            </div>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-white text-[#2B6CB0] rounded px-2 py-1 text-sm outline-none"
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>

          {user && dashboard && (
            <div className="flex gap-4 justify-around py-2">
              <Link to={dashboard.path} onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-2 text-white">
                {dashboard.icon} Dashboard
              </Link>
              <button onClick={logout} className="flex items-center gap-2 text-red-300">
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
          
          {!user && (
             <Link to="/userAdminLogin" onClick={() => setIsDropdownOpen(false)}>
             <button className="w-full bg-white text-[#2B6CB0] py-2 rounded-lg text-sm font-bold">
               Login
             </button>
           </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;