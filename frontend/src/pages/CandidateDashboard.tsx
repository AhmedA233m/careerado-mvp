import {
  useEffect,
  useState,
} from "react";

import {
  useAuth,
} from "../features/auth/AuthContext";

import {
  getMyApplications,
} from "../features/applications/api";

import type {
  Application,
} from "../features/applications/types";


export default function CandidateDashboard() {

  const {
    user,
    token,
  } = useAuth();


  const [applications, setApplications] =
    useState<Application[]>([]);


  useEffect(() => {

    async function loadApplications() {

      if (!token) {
        return;
      }


      try {

        const data =
          await getMyApplications(token);


        setApplications(data);


      } catch {

        setApplications([]);

      }

    }


    loadApplications();

  }, [token]);



  return (

    <main className="min-h-screen p-8">

      <div className="max-w-4xl mx-auto">


        <h1 className="text-3xl font-bold">
          Candidate Dashboard
        </h1>


        <p className="mt-2">
          Welcome {user?.name}
        </p>

        <section className="mt-10">


          <h2 className="text-2xl font-bold">
            Recent Applications
          </h2>



          <div className="space-y-4 mt-4">


            {
              applications.length === 0 ? (

                <p>
                  No applications yet.
                </p>

              ) : (


                applications.slice(0, 5).map(
                  (application) => (

                    <div
                      key={application.id}
                      className="border p-4"
                    >

                      <h3 className="font-bold">
                        {application.job_title}
                      </h3>


                      <p>
                        {application.company_name}
                      </p>


                      <p>
                        Status:
                        {" "}
                        {application.status}
                      </p>


                    </div>

                  )

                )

              )

            }


          </div>


        </section>


      </div>


    </main>

  );

}