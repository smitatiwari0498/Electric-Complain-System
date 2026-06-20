import { useState } from "react";
import StaffLogin from "./StaffLogin.jsx";
import UserLogin from "./UserLogin.jsx";
/* ================= MAIN ================= */
const AdminLogin = ({ setIsLoggedIn }) => {
  const [tab, setTab] = useState("user");

  return (
    <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      <div className="relative z-20 w-full h-135 max-w-4xl bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl flex overflow-hidden">
        
        {/* LEFT PANEL WITH IMAGE (same as before) */}
        <div
          className="hidden md:flex md:w-1/2 px-8 flex-col text-white relative bg-cover bg-center"
          style={{ backgroundImage: "url('2.jpg')" }}
        >
          <div className="absolute inset-0 bg-blue-900/40" />

          <div className="relative z-10">
            <div className="w-16 h-16 rounded-full bg-yellow-400 text-blue-900 flex items-center justify-center text-xl font-bold mb-2 mt-7">
              ECO
            </div>

            <h1 className="text-4xl font-bold mb-5 leading-tight">
              Electric Complaint System
            </h1>

            <p className="text-base leading-relaxed text-blue-50 mb-10">
              Report and track local electricity issues easily. Stay connected with your area electricity department.
            </p>
          </div>

          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full flex justify-center z-10">
            <img src="3.png" alt="illustration" className="w-[70%] max-w-62.5 h-auto" />
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-1/2 p-8 md:p-14 mt-8 flex flex-col justify-center bg-white">
          <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome 👋</h2>

          <p className="text-sm font-medium text-slate-500 mb-8">
            Login your account from {tab === "user" ? "user" : "staff"} panel
          </p>

          <div className="mb-6 border-b border-slate-200 flex">
            <button
              type="button"
              onClick={() => setTab("user")}
              className={`flex-1 py-3 text-sm font-bold ${
                tab === "user" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500"
              }`}
            >
              User Login
            </button>

            <button
              type="button"
              onClick={() => setTab("staff")}
              className={`flex-1 py-3 text-sm font-bold ${
                tab === "staff" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500"
              }`}
            >
              Staff Login
            </button>
          </div>

          {tab === "user" ? <UserLogin setIsLoggedIn={setIsLoggedIn} /> : <StaffLogin setIsLoggedIn={setIsLoggedIn}/>}
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;