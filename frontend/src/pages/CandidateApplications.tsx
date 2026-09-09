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


export default function CandidateApplications() {

  const {
    token,
  } = useAuth();


  const [applications, setApplications] =
    useState<Application[]>([]);


  const [loading, setLoading] =
    useState(true);



  useEffect(() => {

    async function loadApplications() {

      if (!token) {
        return;
      }


      try {

        const data =
          await getMyApplications(token);


        setApplications(data);


      } finally {

        setLoading(false);

      }

    }


    loadApplications();

  }, [token]);



  if (loading) {

    return (
      <p>
        Loading applications...
      </p>
    );

  }



  return (

    <main className="min-h-screen p-8">

      <h1 className="text-3xl font-bold mb-6">
        My Applications
      </h1>


      {
        applications.length === 0 ? (

          <p>
            You have not applied to any jobs yet.
          </p>

        ) : (

          <div className="space-y-4">

            {
              applications.map(
                (application) => (

                <div
                  key={application.id}
                  className="border p-4"
                >

                  <h2 className="text-xl font-bold">
                    {application.job_title}
                  </h2>


                  <p>
                    {application.company_name}
                  </p>


                  <p>
                    {application.location}
                  </p>


                  <p>
                    Employment:
                    {" "}
                    {application.employment_type}
                  </p>


                  <p>
                    Status:
                    {" "}
                    {application.status}
                  </p>


                  <p>
                    Applied:
                    {" "}
                    {new Date(
                      application.created_at,
                    ).toLocaleDateString()}
                  </p>


                </div>

              ))

            }

          </div>

        )
      }


    </main>

  );

}