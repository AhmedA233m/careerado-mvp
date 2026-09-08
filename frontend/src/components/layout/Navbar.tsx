import { useNavigate } from "react-router-dom";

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

      <h2 className="font-bold text-xl">
        Careerado
      </h2>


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