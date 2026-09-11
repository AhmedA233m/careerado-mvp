import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  getEmployerApplications,
} from "../features/employerApplications/api";


import type {
  EmployerApplication,
} from "../features/employerApplications/types";




export default function EmployerApplications() {


  const {
    token,
  } = useAuth();



  const [
    applications,
    setApplications,
  ] = useState<EmployerApplication[]>([]);



  const [
    loading,
    setLoading,
  ] = useState(true);





  async function loadApplications() {


    if (!token) {
      return;
    }



    const data =
      await getEmployerApplications(
        token,
      );


    setApplications(data);

    setLoading(false);

  }






  useEffect(() => {

    loadApplications();

  }, [token]);






  if (loading) {

    return (
      <>

        <p className="p-8">
          Loading applications...
        </p>
      </>
    );

  }







  return (

    <>

      <main className="min-h-screen p-8">


        <div className="max-w-5xl mx-auto">


          <h1 className="text-3xl font-bold">
            Applications Received
          </h1>



          <div className="mt-8 space-y-4">


            {
              applications.length === 0 && (

                <p>
                  No applications received yet.
                </p>

              )
            }





            {
              applications.map(
                (application) => (

                  <div
                    key={application.id}
                    className="border rounded p-5"
                  >


                    <h2 className="text-xl font-bold">
                      {
                        application.candidate_name
                      }
                    </h2>



                    <p>
                      Job:
                      {" "}
                      {
                        application.job_title
                      }
                    </p>



                    <p>
                      Email:
                      {" "}
                      {
                        application.candidate_email
                      }
                    </p>



                    <p>
                      Status:
                      {" "}
                      {
                        application.status
                      }
                    </p>




                    <Link
                      to={`/employer/applications/${application.id}`}
                      className="inline-block mt-4 border px-4 py-2 rounded"
                    >

                      View Application

                    </Link>


                  </div>

                )
              )
            }



          </div>



        </div>


      </main>


    </>

  );

}