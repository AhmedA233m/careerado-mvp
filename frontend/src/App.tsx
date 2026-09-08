import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";


import Login from "./pages/Login";
import Register from "./pages/Register";

import CandidateDashboard from "./pages/CandidateDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";


import ProtectedRoute from "./features/auth/components/ProtectedRoute";



function App() {

  return (

    <BrowserRouter>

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



      </Routes>

    </BrowserRouter>

  );

}


export default App;