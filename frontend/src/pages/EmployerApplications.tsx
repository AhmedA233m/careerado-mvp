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


import Card from "../components/ui/Card";

import Badge from "../components/ui/Badge";

import EmptyState from "../components/ui/EmptyState";

import LoadingState from "../components/ui/LoadingState";

import PageContainer from "../components/layout/PageContainer";

import Button from "../components/ui/Button";

import Toast from "../components/ui/Toast";


import {
  getErrorMessage,
} from "../utils/error";





function formatStatus(
  status:string,
) {

  return (
    status.charAt(0).toUpperCase()
    +
    status.slice(1)
  );

}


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




  const [
    error,
    setError,
  ] = useState("");



  const [
    filter,
    setFilter,
  ] = useState("all");



  const filteredApplications =
    applications.filter(
      (application) =>
      filter === "all"
      ||
      application.status === filter
    );







  async function loadApplications() {


    if (!token) {
      return;
    }



    try {


      const data =
        await getEmployerApplications(
          token,
        );


      setApplications(data);



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    } finally {


      setLoading(false);


    }


  }







  useEffect(() => {

  async function refresh() {
    await loadApplications();
  }

  window.addEventListener(
    "focus",
    refresh,
  );

  loadApplications();


  return () => {

  window.removeEventListener(
    "focus",
    refresh,
  );

  };

  }, [token]);






  if (loading) {


    return (

      <PageContainer>

        <LoadingState
          message="Loading applications..."
        />

      </PageContainer>

    );


  }







  return (

    <PageContainer>


      <div
        className="
          max-w-6xl
          mx-auto
          space-y-8
        "
      >


        <section
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            shadow-sm
            p-8
          "
        >


          <p
            className="
              text-sm
              font-semibold
              text-blue-700
              mb-2
            "
          >
            Employer workspace
          </p>



          <h1
            className="
              text-4xl
              font-bold
              tracking-tight
            "
          >
            Candidate Applications
          </h1>



          <p
            className="
              mt-3
              text-gray-600
            "
          >
            Review candidates, manage hiring progress, and find the right talent for your open roles.
          </p>


        </section>






        <section
          className="
            grid
            grid-cols-2
            lg:grid-cols-5
            gap-4
          "
        >


          <Card>

            <p className="text-sm text-gray-500">
              Total
            </p>

            <p
              className="
                text-3xl
                font-bold
                mt-2
              "
            >
              {applications.length}
            </p>

          </Card>





          <Card>

            <p className="text-sm text-gray-500">
              Submitted
            </p>

            <p className="
              text-3xl
              font-bold
              mt-2
              text-blue-700
            ">

              {
                applications.filter(
                  (a)=>a.status==="submitted"
                ).length
              }

            </p>

          </Card>






          <Card>

            <p className="text-sm text-gray-500">
              Reviewing
            </p>


            <p
              className="
                text-3xl
                font-bold
                mt-2
                text-amber-600
              "
            >

              {
                applications.filter(
                  (a)=>a.status==="reviewing"
                ).length
              }

            </p>


          </Card>






          <Card>

            <p className="text-sm text-gray-500">
              Accepted
            </p>


            <p
              className="
                text-3xl
                font-bold
                mt-2
                text-emerald-600
              "
            >

              {
                applications.filter(
                  (a)=>a.status==="accepted"
                ).length
              }

            </p>

          </Card>






          <Card>

            <p className="text-sm text-gray-500">
              Rejected
            </p>


            <p
              className="
                text-3xl
                font-bold
                mt-2
                text-gray-600
              "
            >

              {
                applications.filter(
                  (a)=>a.status==="rejected"
                ).length
              }

            </p>


          </Card>


        </section>







        {
          error && (

            <Toast

              message={error}

              type="error"

            />

          )

        }








        <div
          className="
            flex
            flex-wrap
            gap-3
          "
        >


          {
            [
              "all",
              "submitted",
              "reviewing",
              "accepted",
              "rejected"

            ].map(status=>(


              <Button

                key={status}

                variant={
                  filter===status
                  ?
                  "primary"
                  :
                  "outline"
                }


                onClick={()=>setFilter(status)}

              >

                {
                  formatStatus(status)
                }


              </Button>


            ))

          }


        </div>









        {
          filteredApplications.length===0

          ?

          <EmptyState

            title="No applications found"

            description={
              filter==="all"
              ?
              "Applications will appear here when candidates apply."
              :
              `No ${formatStatus(filter)} applications found.`
            }

          />


          :


          <div
            className="
              space-y-5
            "
          >


            {
              filteredApplications.map(
                  (application)=>(


                  <Card

                    key={application.id}

                    className="
                      border-slate-200
                      shadow-sm
                      hover:shadow-md
                      transition
                    "


                  >


                    <div
                      className="
                        flex
                        flex-col
                        md:flex-row
                        md:justify-between
                        gap-5
                      "
                    >



                      <div
                        className="
                          space-y-3
                        "
                      >


                        <div>

                          <p
                            className="
                              text-sm
                              text-gray-500
                            "
                          >
                            Candidate
                          </p>


                          <h2
                            className="
                              text-2xl
                              font-bold
                            "
                          >

                            {application.candidate_name}

                          </h2>


                        </div>




                        <p
                          className="
                            font-medium
                          "
                        >

                          Applied for:

                          {" "}

                          {application.job_title}

                        </p>




                        <p
                          className="
                            text-gray-600
                          "
                        >

                          {application.candidate_email}

                        </p>




                        <p
                          className="
                            text-sm
                          text-gray-500
                          "
                        >

                          Applied:

                          {" "}

                          {
                            new Date(
                              application.created_at
                            )
                            .toLocaleDateString()
                          }


                        </p>



                      </div>







                      <div
                        className="
                          flex
                          flex-col
                          items-start
                          md:items-end
                          gap-3
                        "
                      >



                        <Badge>

                          {
                            formatStatus(
                              application.status
                            )
                          }

                        </Badge>





                        <Link

                          to={
                          `/employer/applications/${application.id}`
                          }

                        >

                          <Button

                            variant="outline"

                          >

                            Review Candidate

                          </Button>


                        </Link>


                      </div>




                    </div>


                  </Card>



                )

              )

            }



          </div>


        }




      </div>


    </PageContainer>

  );


}