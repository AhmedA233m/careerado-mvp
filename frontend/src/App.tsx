import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";


import { useAuth } from "./features/auth/AuthContext";

import Navbar from "./components/layout/Navbar";
import PublicNavbar from "./components/layout/PublicNavbar";


import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CandidateDashboard from "./pages/CandidateDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import CandidateProfile from "./pages/CandidateProfile";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import CandidateApplications from "./pages/CandidateApplications";
import CompanyProfile from "./pages/CompanyProfile";
import EmployerJobs from "./pages/EmployerJobs";
import EmployerJobForm from "./pages/EmployerJobForm";
import EmployerApplications from "./pages/EmployerApplications";
import EmployerApplicationDetails from "./pages/EmployerApplicationDetails";
import Pricing from "./pages/Pricing";
import SubscriptionSuccess from "./pages/SubscriptionSuccess";
import SubscriptionCancel from "./pages/SubscriptionCancel";
import SubscriptionDashboard from "./pages/SubscriptionDashboard";


import ProtectedRoute from "./features/auth/components/ProtectedRoute";



function AppRoutes() {

  return (

    <Routes>


      <Route
        path="/"
        element={<LandingPage />}
      />


      <Route
        path="/login"
        element={<Login />}
      />


      <Route
        path="/register"
        element={<Register />}
      />



      <Route
        path="/candidate/dashboard"
        element={
          <ProtectedRoute role="candidate">
            <CandidateDashboard />
          </ProtectedRoute>
        }
      />



      <Route
        path="/employer/dashboard"
        element={
          <ProtectedRoute role="employer">
            <EmployerDashboard />
          </ProtectedRoute>
        }
      />


      <Route
        path="/candidate/profile"
        element={
          <ProtectedRoute role="candidate">
            <CandidateProfile />
          </ProtectedRoute>
        }
      />



      <Route
        path="/jobs"
        element={<Jobs />}
      />



      <Route
        path="/jobs/:id"
        element={<JobDetails />}
      />



      <Route
        path="/pricing"
        element={<Pricing />}
      />



      <Route
        path="/subscription/success"
        element={
          <ProtectedRoute role="employer">
            <SubscriptionSuccess /> 
          </ProtectedRoute>
        }
      />



      <Route
        path="/subscription/cancel"
        element={<SubscriptionCancel />}
      />



      <Route
        path="/subscription"
        element={
          <ProtectedRoute role="employer">
            <SubscriptionDashboard />
          </ProtectedRoute>
        }
      />



      <Route
        path="/candidate/applications"
        element={
          <ProtectedRoute role="candidate">
            <CandidateApplications />
          </ProtectedRoute>
        }
      />


      <Route
        path="/employer/company"
        element={
          <ProtectedRoute role="employer">
            <CompanyProfile />
          </ProtectedRoute>
        }
      />


      <Route
        path="/employer/jobs"
        element={
          <ProtectedRoute role="employer">
            <EmployerJobs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employer/jobs/create"
        element={
          <ProtectedRoute role="employer">
            <EmployerJobForm />
          </ProtectedRoute>
        }
      />


      <Route
        path="/employer/jobs/:id/edit"
        element={
          <ProtectedRoute role="employer">
            <EmployerJobForm />
          </ProtectedRoute>
        }
      />


      <Route
        path="/employer/applications"
        element={
          <ProtectedRoute role="employer">
            <EmployerApplications />
          </ProtectedRoute>
        }
      />


      <Route
        path="/employer/applications/:id"
        element={
          <ProtectedRoute role="employer">
            <EmployerApplicationDetails />
          </ProtectedRoute>
        }
      />


      <Route
        path="*"
        element={
          <LandingPage />
        }
      />




    </Routes>

  );

}



function AppLayout() {

  const {
    isAuthenticated,
  } = useAuth();



  return (

    <>

      {
        isAuthenticated
          ?
          <Navbar />
          :
          <PublicNavbar />
      }


      <AppRoutes />


    </>

  );

}



function App() {

  return (

    <BrowserRouter>

      <AppLayout />

    </BrowserRouter>

  );

}


export default App;