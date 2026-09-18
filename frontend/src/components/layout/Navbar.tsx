import { useNavigate, Link } from "react-router-dom";

import { useAuth } from "../../features/auth/AuthContext";


export default function Navbar() {

  const {
    user,
    logout,
  } = useAuth();


  const navigate = useNavigate();


  function handleLogout() {

    logout();

    navigate("/login");

  }


  return (

    <nav className="w-full border-b p-4 flex justify-between items-center">

      <div className="flex items-center gap-8">

        <Link
          to="/candidate/dashboard"
          className="font-bold text-xl"
        >
          Careerado
        </Link>


        {user?.role === "candidate" && (

          <div className="flex gap-4">

            <Link to="/candidate/dashboard">
              Dashboard
            </Link>


            <Link to="/jobs">
              Jobs
            </Link>


            <Link to="/candidate/applications">
              Applications
            </Link>


            <Link to="/candidate/profile">
              Profile
            </Link>

          </div>

        )}


        {user?.role === "employer" && (

          <div className="flex gap-4">

            <Link to="/employer/dashboard">
              Dashboard
            </Link>

            <Link to="/employer/company">
              Company
            </Link>

            <Link to="/employer/jobs">
              Jobs
            </Link>

            <Link to="/employer/applications">
              Applications
            </Link>

            <Link to="/subscription">
              Subscription
            </Link>

          </div>

        )}

      </div>



      <div className="flex items-center gap-4">

        <span>
          {user?.name}
        </span>


        <button
          onClick={handleLogout}
          className="border px-3 py-1 rounded"
        >
          Logout
        </button>

      </div>

    </nav>

  );

}