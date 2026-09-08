import Navbar from "../components/layout/Navbar";

import { useAuth } from "../features/auth/AuthContext";


export default function CandidateDashboard() {

  const { user } = useAuth();


  return (

    <>

      <Navbar />


      <main className="min-h-screen flex items-center justify-center">

        <div>

          <h1 className="text-3xl font-bold">
            Candidate Dashboard
          </h1>


          <p className="mt-4">
            Welcome {user?.name}
          </p>

        </div>

      </main>

    </>

  );

}