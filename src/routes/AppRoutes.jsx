import { Routes, Route, Navigate } from "react-router-dom";

// =========================================
// PUBLIC / AUTH
// =========================================

import LandingPage from "../pages/public/LandingPage";
import RoleSelection from "../pages/auth/RoleSelection";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

// =========================================
// STUDENT
// =========================================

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
import InternshipWorkspace from "../pages/student/InternshipWorkspace";
// =========================================
// INDUSTRY
// =========================================

import IndustryDashboard from "../pages/industry/IndustryDashboard";
import IndustryProfile from "../pages/industry/IndustryProfile";
import PostOpportunity from "../pages/industry/PostOpportunity";
import ManageOpportunities from "../pages/industry/ManageOpportunities";
import Applications from "../pages/industry/Applications";
import CandidateMatching from "../pages/industry/CandidateMatching";
import ApplicantComparison from "../pages/industry/ApplicantComparison";
import TalentPool from "../pages/industry/TalentPool";
import LearningPrograms from "../pages/industry/LearningPrograms";
import IndustryChallenges from "../pages/industry/IndustryChallenges";
import IndustrySettings from "../pages/industry/IndustrySettings";
import InternshipManagement from "../pages/industry/InternshipManagement";
// =========================================
// ACADEMIA
// =========================================

import AcademiaDashboard from "../pages/academia/AcademiaDashboard.jsx";
import AcademiaProfile from "../pages/academia/AcademiaProfile";
import FacultyInternships from "../pages/academia/FacultyInternships";
import IndustrialTraining from "../pages/academia/IndustrialTraining";
import FDPTraining from "../pages/academia/FDPTraining";
import ResearchProjects from "../pages/academia/ResearchProjects";
import Consultancy from "../pages/academia/Consultancy";
import Mentorship from "../pages/academia/Mentorship";
import Collaboration from "../pages/academia/Collaboration";

import InstitutionDashboard from "../pages/institution/InstitutionDashboard";
import StudentAnalytics from "../pages/institution/StudentAnalytics";
import SkillAnalytics from "../pages/institution/SkillAnalytics";
import PlacementAnalytics from "../pages/institution/PlacementAnalytics";
import InternshipAnalytics from "../pages/institution/InternshipAnalytics";
import IndustryPartners from "../pages/institution/IndustryPartners";
import SkillGapAnalysis from "../pages/institution/SkillGapAnalysis";
import PlacementReadiness from "../pages/institution/PlacementReadiness";
import Reports from "../pages/institution/Reports";
import PublicPortfolio from "../pages/public/PublicPortfolio";

function AppRoutes() {
  return (
    <Routes>

      {/* =====================================
          PUBLIC / AUTH
          ===================================== */}

      <Route path="/" element={<LandingPage />} />

      <Route
        path="/role-selection"
        element={<RoleSelection />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />


      {/* =====================================
          STUDENT PORTAL
          ===================================== */}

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
      <Route
  path="/student/live-projects"
  element={<InternshipWorkspace />}
/>

      <Route
  path="/portfolio/:userId"
  element={<PublicPortfolio />}
/>

      {/* =====================================
          INDUSTRY PORTAL
          ===================================== */}

      <Route
        path="/industry/dashboard"
        element={<IndustryDashboard />}
      />

      <Route
        path="/industry/profile"
        element={<IndustryProfile />}
      />

      <Route
        path="/industry/opportunities"
        element={<PostOpportunity />}
      />

      <Route
        path="/industry/manage-opportunities"
        element={<ManageOpportunities />}
      />

      <Route
        path="/industry/applications"
        element={<Applications />}
      />

      <Route
        path="/industry/candidates"
        element={<CandidateMatching />}
      />

      <Route
        path="/industry/candidates/compare"
        element={<ApplicantComparison />}
      />

      <Route
        path="/industry/talent-pool"
        element={<TalentPool />}
      />

      <Route
        path="/industry/learning"
        element={<LearningPrograms />}
      />

      <Route
        path="/industry/challenges"
        element={<IndustryChallenges />}
      />

      <Route
        path="/industry/settings"
        element={<IndustrySettings />}
      />
      <Route
  path="/industry/internships"
  element={<InternshipManagement />}
/>


      {/* =====================================
          ACADEMIA PORTAL
          ===================================== */}

      <Route
        path="/academia/dashboard"
        element={<AcademiaDashboard />}
      />
      <Route
  path="/academia/profile"
  element={<AcademiaProfile />}
/>

<Route
  path="/academia/faculty-opportunities"
  element={<FacultyInternships />}
/>

<Route
  path="/academia/industrial-training"
  element={<IndustrialTraining />}
/>

<Route
  path="/academia/fdp-training"
  element={<FDPTraining />}
/>

<Route
  path="/academia/research"
  element={<ResearchProjects />}
/>

<Route
  path="/academia/consultancy"
  element={<Consultancy />}
/>

<Route
  path="/academia/mentorship"
  element={<Mentorship />}
/>

<Route
  path="/academia/collaboration"
  element={<Collaboration />}
/>

      {/* =====================================
          INSTITUTION PORTAL
          ===================================== */}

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


      {/* =====================================
          FALLBACK
          ===================================== */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default AppRoutes;