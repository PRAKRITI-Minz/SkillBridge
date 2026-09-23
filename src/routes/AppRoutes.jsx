import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/public/LandingPage";
import RoleSelection from "../pages/auth/RoleSelection";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

import StudentDashboard from "../pages/student/StudentDashboard";
import IndustryDashboard from "../pages/industry/IndustryDashboard";
import AcademiaDashboard from "../pages/academia/AcademiaDashboard.jsx";
import InstitutionDashboard from "../pages/institution/InstitutionDashboard";

function AppRoutes() {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/role-selection" element={<RoleSelection />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Student */}
      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />

      {/* Industry */}
      <Route
        path="/industry/dashboard"
        element={<IndustryDashboard />}
      />

      {/* Academia */}
      <Route
        path="/academia/dashboard"
        element={<AcademiaDashboard />}
      />

      {/* Institution */}
      <Route
        path="/institution/dashboard"
        element={<InstitutionDashboard />}
      />

      {/* Unknown URL */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default AppRoutes;