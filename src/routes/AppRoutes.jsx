import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/common/Home";
import About from "../pages/common/About";
import Contact from "../pages/common/Contact";
import NotFound from "../pages/common/NotFound";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";


import CandidateDashboard from "../pages/candidate/CandidateDashboard";
import BrowseJobs from "../pages/candidate/BrowseJobs";
import JobDetails from "../pages/candidate/JobDetails";
import AppliedJobs from "../pages/candidate/AppliedJobs";
import ResumeUpload from "../pages/candidate/ResumeUpload";
import Profile from "../pages/candidate/Profile";
import Notifications from "../pages/candidate/Notifications";
import Interviews from "../pages/candidate/Interviews";

import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";
import CreateJob from "../pages/recruiter/CreateJob";
import ManageJobs from "../pages/recruiter/ManageJobs";

import Applicants from "../pages/recruiter/Applicants";

import ScheduleInterview from "../pages/recruiter/ScheduleInterview";

import RecruiterProfile from "../pages/recruiter/RecruiterProfile";

import EditJob from "../pages/recruiter/EditJob";

import AdminDashboard from "../pages/admin/AdminDashboard";

import ManageUsers from "../pages/admin/ManageUsers";

import ApproveRecruiters from "../pages/admin/ApproveRecruiters";

import Reports from "../pages/admin/Reports";

import Settings from "../pages/admin/Settings";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Common Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
        <Route
            path="/candidate/dashboard"
            element={<CandidateDashboard />}
        />

        <Route
            path="/candidate/jobs"
            element={<BrowseJobs />}
        />

        <Route path="/candidate/job-details" element={<JobDetails />} />

        <Route path="/candidate/applications" element={<AppliedJobs />} />

        <Route path="/candidate/resume" element={<ResumeUpload />} />

        <Route path="/candidate/profile" element={<Profile />} />

        <Route path="/candidate/notifications" element={<Notifications />} />

        <Route path="/candidate/interviews" element={<Interviews />} />

        <Route
          path="/recruiter/dashboard"
          element={<RecruiterDashboard />}
        />

        <Route
          path="/recruiter/create-job"
          element={<CreateJob />}
        />

        <Route
          path="/recruiter/manage-jobs"
          element={<ManageJobs />}
        />

        <Route
          path="/recruiter/applicants"
          element={<Applicants />}
        />

        <Route
          path="/recruiter/schedule-interview"
          element={<ScheduleInterview />}
        />

        <Route
          path="/recruiter/profile"
          element={<RecruiterProfile />}
        />

        <Route
          path="/recruiter/edit-job/:id"
          element={<EditJob />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

      <Route
        path="/admin/users"
        element={<ManageUsers />}
      />

      <Route
        path="/admin/recruiters"
        element={<ApproveRecruiters />}
      />

      <Route
        path="/admin/reports"
        element={<Reports />}
      />

      <Route
        path="/admin/settings"
        element={<Settings />}
      />

      </Routes>
            </BrowserRouter>
          );
        }





export default AppRoutes;