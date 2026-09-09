import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";


import { useAuth } from "./features/auth/AuthContext";

import Navbar from "./components/layout/Navbar";


import Login from "./pages/Login";
import Register from "./pages/Register";

import CandidateDashboard from "./pages/CandidateDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import CandidateProfile from "./pages/CandidateProfile";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import CandidateApplications from "./pages/CandidateApplications";


import ProtectedRoute from "./features/auth/components/ProtectedRoute";



function AppRoutes() {

  return (

    <Routes>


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
        path="/candidate/applications"
        element={
          <ProtectedRoute role="candidate">
            <CandidateApplications />
          </ProtectedRoute>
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
        isAuthenticated && (
          <Navbar />
        )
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