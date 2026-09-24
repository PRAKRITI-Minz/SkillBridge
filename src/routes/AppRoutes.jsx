import { Routes, Route, Navigate } from "react-router-dom";

// Public pages
import LandingPage from "../pages/public/LandingPage";
import RoleSelection from "../pages/auth/RoleSelection";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

// Student pages
import StudentDashboard from "../pages/student/StudentDashboard";
import StudentProfile from "../pages/student/StudentProfile";
import Skills from "../pages/student/Skills";
import SkillAssessment from "../pages/student/SkillAssessment";
import SkillProfile from "../pages/student/SkillProfile";
import CareerPath from "../pages/student/CareerPath";
import LearningRoadmap from "../pages/student/LearningRoadmap";
import Recommendations from "../pages/student/Recommendations";
import MatchExplanation from "../pages/student/MatchExplanation";
import ApplicationTracker from "../pages/student/ApplicationTracker";
import ResumeBuilder from "../pages/student/ResumeBuilder";
import DigitalPortfolio from "../pages/student/DigitalPortfolio";
import MentorshipHub from "../pages/student/MentorshipHub";
import LiveProjectWorkspace from "../pages/student/LiveProjectWorkspace";

// Other portals
import IndustryDashboard from "../pages/industry/IndustryDashboard";
import AcademiaDashboard from "../pages/academia/AcademiaDashboard.jsx";

import InstitutionDashboard from "../pages/institution/InstitutionDashboard";
import StudentAnalytics from "../pages/institution/StudentAnalytics";
import SkillAnalytics from "../pages/institution/SkillAnalytics";
import PlacementAnalytics from "../pages/institution/PlacementAnalytics";
import InternshipAnalytics from "../pages/institution/InternshipAnalytics";
import IndustryPartners from "../pages/institution/IndustryPartners";
import SkillGapAnalysis from "../pages/institution/SkillGapAnalysis";
import PlacementReadiness from "../pages/institution/PlacementReadiness";
import Reports from "../pages/institution/Reports";

function AppRoutes() {
  return (
    <Routes>

      {/* ================= PUBLIC ================= */}

      <Route
        path="/"
        element={<LandingPage />}
      />

      <Route
        path="/role-selection"
        element={<RoleSelection />}
      />

      {/* ================= AUTH ================= */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />


      {/* ================= STUDENT ================= */}

      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />

      <Route
        path="/student/profile"
        element={<StudentProfile />}
      />

      <Route
        path="/student/skills"
        element={<Skills />}
      />

      <Route
        path="/student/skill-assessment"
        element={<SkillAssessment />}
      />

      <Route
        path="/student/skill-profile"
        element={<SkillProfile />}
      />

      <Route
        path="/student/career"
        element={<CareerPath />}
      />

      <Route
        path="/student/learning"
        element={<LearningRoadmap />}
      />

      <Route
        path="/student/opportunities"
        element={<Recommendations />}
      />

      <Route
        path="/student/match-explanation"
        element={<MatchExplanation />}
      />

      <Route
        path="/student/applications"
        element={<ApplicationTracker />}
      />

      <Route
        path="/student/resume"
        element={<ResumeBuilder />}
      />

      <Route
        path="/student/portfolio"
        element={<DigitalPortfolio />}
      />

      <Route
        path="/student/mentorship"
        element={<MentorshipHub />}
      />

      <Route
        path="/student/live-projects"
        element={<LiveProjectWorkspace />}
      />


      {/* ================= OTHER PORTALS ================= */}

      <Route
        path="/industry/dashboard"
        element={<IndustryDashboard />}
      />

      <Route
        path="/academia/dashboard"
        element={<AcademiaDashboard />}
      />

      <Route
        path="/institution/dashboard"
        element={<InstitutionDashboard />}
      />

      <Route
  path="/institution/students"
  element={<StudentAnalytics />}
/>

<Route
  path="/institution/skills"
  element={<SkillAnalytics />}
/>

<Route
  path="/institution/placements"
  element={<PlacementAnalytics />}
/>

<Route
  path="/institution/internships"
  element={<InternshipAnalytics />}
/>

<Route
  path="/institution/partners"
  element={<IndustryPartners />}
/>

<Route
  path="/institution/skill-gaps"
  element={<SkillGapAnalysis />}
/>

<Route
  path="/institution/readiness"
  element={<PlacementReadiness />}
/>

<Route
  path="/institution/reports"
  element={<Reports />}
/>


      {/* ================= UNKNOWN URL ================= */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default AppRoutes;