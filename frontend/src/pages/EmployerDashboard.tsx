import {
  useEffect,
  useState,
} from "react";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  getEmployerDashboard,
} from "../features/employerDashboard/api";


import type {
  EmployerDashboard,
} from "../features/employerDashboard/types";




export default function EmployerDashboard() {


  const {
    user,
    token,
  } = useAuth();




  const [
    dashboard,
    setDashboard,
  ] = useState<EmployerDashboard | null>(
    null,
  );



  const [
    loading,
    setLoading,
  ] = useState(true);





  async function loadDashboard() {


    if (!token) {
      return;
    }


    const data =
      await getEmployerDashboard(
        token,
      );


    setDashboard(data);

    setLoading(false);

  }






  useEffect(() => {

    loadDashboard();

  }, [token]);







  if (loading) {

    return (

      <main className="min-h-screen p-8">

        <p>
          Loading dashboard...
        </p>

      </main>

    );

  }








  if (!dashboard) {

    return (

      <main className="min-h-screen p-8">

        <p>
          Failed to load dashboard
        </p>

      </main>

    );

  }








  return (

    <main className="min-h-screen p-8">


      <div className="max-w-5xl mx-auto">





        <h1 className="text-3xl font-bold">

          Employer Dashboard

        </h1>





        <p className="mt-3">

          Welcome{" "}
          {user?.name}

        </p>









        <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">



          <div className="border rounded p-5">

            <h2 className="font-bold">
              Total Jobs
            </h2>


            <p className="text-3xl mt-2">
              {dashboard.jobs.total}
            </p>

          </div>





          <div className="border rounded p-5">

            <h2 className="font-bold">
              Published Jobs
            </h2>


            <p className="text-3xl mt-2">
              {dashboard.jobs.published}
            </p>

          </div>





          <div className="border rounded p-5">

            <h2 className="font-bold">
              Draft Jobs
            </h2>


            <p className="text-3xl mt-2">
              {dashboard.jobs.draft}
            </p>

          </div>



        </section>









        <section className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-4">



          <div className="border rounded p-4">

            <h3>
              Total Applications
            </h3>


            <p className="text-2xl font-bold">
              {dashboard.applications.total}
            </p>

          </div>





          <div className="border rounded p-4">

            <h3>
              Submitted
            </h3>


            <p className="text-2xl font-bold">
              {dashboard.applications.submitted}
            </p>

          </div>





          <div className="border rounded p-4">

            <h3>
              Reviewing
            </h3>


            <p className="text-2xl font-bold">
              {dashboard.applications.reviewing}
            </p>

          </div>





          <div className="border rounded p-4">

            <h3>
              Accepted
            </h3>


            <p className="text-2xl font-bold">
              {dashboard.applications.accepted}
            </p>

          </div>





          <div className="border rounded p-4">

            <h3>
              Rejected
            </h3>


            <p className="text-2xl font-bold">
              {dashboard.applications.rejected}
            </p>

          </div>



        </section>









        <section className="mt-10">


          <h2 className="text-2xl font-bold">

            Recent Applications

          </h2>





          <div className="mt-4 space-y-3">



            {
              dashboard.recent_applications.length === 0 && (

                <p>
                  No applications yet
                </p>

              )
            }







            {
              dashboard.recent_applications.map(
                (application) => (

                  <div
                    key={application.id}
                    className="border rounded p-4"
                  >


                    <h3 className="font-bold">

                      {application.candidate_name}

                    </h3>



                    <p>

                      {application.job_title}

                    </p>



                    <p className="mt-2">

                      Status:
                      {" "}
                      {application.status}

                    </p>



                  </div>

                ),
              )
            }



          </div>



        </section>






      </div>


    </main>

  );

}