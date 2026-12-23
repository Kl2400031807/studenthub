import Register from "./pages/Register";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import Courses from "./pages/Courses";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import CourseDetails from "./pages/CourseDetails";
import AssignmentDetails from "./pages/AssignmentDetails";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import About from "./pages/About";
import DashboardLayout from "./layouts/DashboardLayout";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";
import { useEffect } from "react";
function ResetScroll() {
  const { pathname } = useLocation();
  useEffect(() => {window.scrollTo(0, 0)}, [pathname]);
  return null;
}
export default function App() {
  return (
    <BrowserRouter>
      <ResetScroll />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="courses" element={<Courses />} />
            <Route path="courses/:courseId" element={<CourseDetails />} />
            <Route element={<RoleRoute allowedRoles={["student", "admin"]} />}>
              <Route path="assignments" element={<Courses tasks />} />
              <Route
                path="assignments/:assignmentId"
                element={<AssignmentDetails />}
              />
            </Route>
          </Route>
        </Route>
        <Route element={<RoleRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
        <Route element={<RoleRoute allowedRoles={["teacher"]} />}>
          <Route path="/teacher" element={<TeacherDashboard />} />
        </Route>
        <Route
          path="*"
          element={
            <section>
              <h1>Page not found</h1>
              <Link to="/">Home</Link>
            </section>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
