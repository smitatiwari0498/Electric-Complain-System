// ================= App.jsx =================
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

/* ================= Public Panel ================= */
import TopNavbar from "./PublicPanel/Component/Navbar/TopNavbar.jsx";
import MidNavbar from "./PublicPanel/Component/Navbar/MidNavbar.jsx";
import PublicNavbar from "./PublicPanel/Component/Navbar/Navbar.jsx";
import Footer from "./PublicPanel/Component/Navbar/Footer.jsx";

import Home from "./PublicPanel/Pages/Home.jsx";
import About from "./PublicPanel/Pages/About.jsx";
import Services from "./PublicPanel/Pages/Services.jsx";
import ContactPage from "./PublicPanel/Pages/Contact.jsx";

/* ================= User Panel ================= */
import UserDashboard from "./UserPanel/Pages/UserDashBorad.jsx";
import ComplaintForm from "./UserPanel/Pages/ComplaintForm.jsx";
import MyComplaints from "./UserPanel/Pages/MyComplaints.jsx";
import TrackComplaint from "./UserPanel/Pages/TrackComplaint.jsx";
import DashboardNavbar from "./UserPanel/Components/UserDashBoard/Navbar.jsx";

/* ================= Admin Panel ================= */
import AdminLogin from "./PublicPanel/Pages/AdminLogin.jsx";
import AdminDashboard from "./AdminPanel/Pages/AdminDashboard.jsx";
import AdminNavbar from "./AdminPanel/Component/AdminNavbar.jsx";
import StaffManagement from "./AdminPanel/Pages/StaffManagement.jsx";
import UserManagement from "./AdminPanel/Pages/UserManagement.jsx";
import ComplaintManagement from "./AdminPanel/Pages/ComplaintManagement.jsx";
import Settings from "./AdminPanel/Pages/Settings.jsx";
import ManageStaff from "./AdminPanel/Component/StaffManagement/CommonComponent/ManageStaff.jsx";

/* ================= Staff Panel (NEW) ================= */
import StaffDashboard from "./StaffPanel/Pages/StaffDashBoadrd.jsx";
import StaffNavbar from "./StaffPanel/Components/StaffNavbar.jsx";

/* ================= Common ================= */
import CommonProfile from "./CommonComponent/CommonProfile.jsx";
import { UserProvider } from "./UserPanel/UserDashboardContext/UserProvider.jsx";
import { LanguageProvider } from "./PublicPanel/Context/LanguageContext.jsx";
import AssignedComplaints from "./StaffPanel/Pages/AssignedComplaints.jsx";

/* ================= Auth Helpers ================= */
const getAuthToken = () => localStorage.getItem("token");
const getUserRole = () => localStorage.getItem("role");

/* ================= Protected Route (User) ================= */
const ProtectedUserRoute = () => {
  const token = getAuthToken();
  return token ? <Outlet /> : <Navigate to="/userAdminLogin" replace />;
};

/* ================= Admin Route ================= */
const ProtectedAdminRoute = () => {
  const token = getAuthToken();
  const role = getUserRole();

  if (!token) return <Navigate to="/userAdminLogin" replace />;
  if (role !== "admin") return <Navigate to="/" replace />;

  return <Outlet />;
};

/* ================= Staff Route (NEW) ================= */
const ProtectedStaffRoute = () => {
  const token = getAuthToken();
  const role = getUserRole();

  if (!token) return <Navigate to="/userAdminLogin" replace />;
  if (role !== "staff") return <Navigate to="/" replace />;

  return <Outlet />;
};

/* ================= User Layout ================= */
const UserDashboardLayout = () => (
  <UserProvider>
    <TopNavbar />
    <MidNavbar />
    <div className="flex">
      <DashboardNavbar />
      
    </div>
  </UserProvider>
);

/* ================= Admin Layout ================= */
const AdminDashboardLayout = () => (
  <UserProvider>
    <div className="flex">
      <AdminNavbar />
      
    </div>
  </UserProvider>
);

/* ================= Staff Layout (NEW) ================= */
const StaffDashboardLayout = () => (
  <UserProvider>
    <div className="flex">
      <StaffNavbar />
      {/* <Outlet /> */}
    </div>
  </UserProvider>
);

/* ================= Header Layout ================= */
const HeaderLayout = () => {
  const { pathname } = useLocation();
  const token = getAuthToken();

  const isDashboardRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/admin-dashboard") ||
    pathname.startsWith("/staff-dashboard");

  if (isDashboardRoute) return null;

  return (
    <>
      <TopNavbar />
      <MidNavbar />
      <PublicNavbar />
    </>
  );
};

/* ================= App ================= */
const App = () => {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <HeaderLayout />

        <Routes>
          {/* ================= Public Routes ================= */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* ================= Login ================= */}
          <Route path="/userAdminLogin" element={<AdminLogin />} />

          {/* ================= User Panel ================= */}
          <Route element={<ProtectedUserRoute />}>
            <Route path="/dashboard" element={<UserDashboardLayout />}>
              <Route index element={<UserDashboard />} />
              <Route path="complaintForm" element={<ComplaintForm />} />
              <Route path="myComplaints" element={<MyComplaints />} />
              <Route path="trackComplaint" element={<TrackComplaint />} />
              <Route path="profile" element={<CommonProfile role="user" />} />
            </Route>
          </Route>

          {/* ================= Admin Panel ================= */}
          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin-dashboard" element={<AdminDashboardLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="staffManagement" element={<StaffManagement />} />
              <Route path="userManagement" element={<UserManagement />} />
              <Route path="complaintManagement" element={<ComplaintManagement />} />
              <Route path="settings" element={<Settings />} />
              <Route path="profile" element={<CommonProfile role="admin" />} />
              <Route path="manageStaff" element={<ManageStaff />} />
              <Route path="manageStaff/:zoneId" element={<ManageStaff />} />
            </Route>
          </Route>

          {/* ================= Staff Panel (NEW) ================= */}
          <Route element={<ProtectedStaffRoute />}>
            <Route path="/staff-dashboard" element={<StaffDashboardLayout />}>
              <Route index element={<StaffDashboard />} />
              <Route path="assigned-complaints" element={<AssignedComplaints />} />
               <Route path="profile" element={<CommonProfile role="staff" />} />
            </Route>
          </Route>
        </Routes>

        <Footer />
      </LanguageProvider>
    </BrowserRouter>
  );
};

export default App;