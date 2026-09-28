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
  closeEmployerJob,
  getEmployerJobs,
  publishEmployerJob,
} from "../features/employerJobs/api";


import type {
  EmployerJob,
} from "../features/employerJobs/types";


import ConfirmModal from "../components/ui/ConfirmModal";

import Card from "../components/ui/Card";

import Badge from "../components/ui/Badge";

import EmptyState from "../components/ui/EmptyState";

import LoadingState from "../components/ui/LoadingState";

import PageContainer from "../components/layout/PageContainer";

import Button from "../components/ui/Button";


import {
  getErrorMessage,
} from "../utils/error";








function formatStatus(
  status: string,
) {

  return (
    status.charAt(0).toUpperCase()
    +
    status.slice(1)
  );

}


export default function EmployerJobs() {


  const {
    token,
  } = useAuth();




  const [
    jobs,
    setJobs,
  ] = useState<EmployerJob[]>([]);




  const [
    loading,
    setLoading,
  ] = useState(true);




  const [
    error,
    setError,
  ] = useState("");




  const [
    jobToClose,
    setJobToClose,
  ] = useState<string | null>(null);




  const [
    jobToPublish,
    setJobToPublish,
  ] = useState<string | null>(null);









  async function loadJobs() {


    if (!token) {
      return;
    }



    try {


      const data =
        await getEmployerJobs(
          token,
        );


      setJobs(data);



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    } finally {


      setLoading(false);


    }


  }








  useEffect(() => {


    loadJobs();


  }, [token]);









  async function handlePublish(
    id:string,
  ) {


    if (!token) {
      return;
    }



    try {


      await publishEmployerJob(
        token,
        id,
      );


      await loadJobs();



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }









  async function handleClose(
    id:string,
  ) {


    if (!token) {
      return;
    }



    try {


      await closeEmployerJob(
        token,
        id,
      );


      await loadJobs();



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }









  function getSelectedJobStatus(
    id:string | null,
  ) {


    return jobs.find(
      (job) =>
        job.id === id,
    )?.status;


  }










  if (loading) {


    return (

      <PageContainer>

        <LoadingState
          message="Loading jobs..."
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


        {/* Header */}

        <section
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            p-8
            shadow-sm
            flex
            flex-col
            gap-6
            md:flex-row
            md:items-center
            md:justify-between
          "
        >

          <div>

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
              Manage Job Postings
            </h1>


            <p
              className="
                mt-3
                text-gray-600
                max-w-xl
              "
            >
              Create, publish, and manage opportunities
              for candidates on Careerado.
            </p>


          </div>



          <Link
            to="/employer/jobs/create"
          >

            <Button
              className="
                bg-blue-700
                hover:bg-blue-800
                w-full
                md:w-auto
              "
            >

              Create Job

            </Button>


          </Link>



        </section>





        {/* Stats */}

        <section
          className="
            grid
            grid-cols-1
            sm:grid-cols-4
            gap-4
          "
        >


          <Card>
            <p className="text-gray-500">
              Total Jobs
            </p>

            <p
              className="
                text-4xl
                font-bold
                mt-3
              "
            >
              {jobs.length}
            </p>

          </Card>




          <Card>

            <p className="text-gray-500">
              Published
            </p>

            <p
              className="
                text-4xl
                font-bold
                mt-3
                text-emerald-600
              "
            >
              {
                jobs.filter(
                  (job)=>
                  job.status==="published"
                ).length
              }
            </p>

          </Card>




          <Card>

            <p className="text-gray-500">
              Drafts
            </p>

            <p
              className="
                text-4xl
                font-bold
                mt-3
                text-amber-600
              "
            >
              {
                jobs.filter(
                  (job)=>
                  job.status==="draft"
                ).length
              }
            </p>

          </Card>




          <Card>

            <p className="text-gray-500">
              Closed
            </p>

            <p
              className="
                text-4xl
                font-bold
                mt-3
                text-slate-600
              "
            >
              {
                jobs.filter(
                  (job)=>
                  job.status==="closed"
                ).length
              }
            </p>

          </Card>


        </section>






        {
          error && (

            <Card>

              <p
                className="
                  text-red-600
                "
              >
                {error}
              </p>

            </Card>

          )
        }







        {/* Jobs List */}


        <section
          className="
            space-y-5
          "
        >



        {
          jobs.length === 0

          ?

          (

            <EmptyState

              title="No job postings yet"

              description="
                Create your first job posting
                and start receiving applications.
              "

            />

          )

          :

          (

            jobs.map(

              (job)=>(


                <Card

                  key={job.id}

                  className="
                    border-slate-200
                    hover:shadow-md
                    transition
                  "

                >


                  <div

                    className="
                      flex
                      flex-col
                      gap-6
                      md:flex-row
                      md:justify-between
                    "

                  >



                    <div
                      className="
                        flex-1
                      "
                    >


                      <h2
                        className="
                          text-xl
                          font-bold
                        "
                      >

                        <Link
                          to={`/employer/jobs/${job.id}/edit`}
                        >

                          {job.title}

                        </Link>


                      </h2>



                      <p
                        className="
                          mt-2
                          text-gray-600
                        "
                      >

                        📍 {job.location || "Remote"}

                      </p>



                      <p
                        className="
                          mt-1
                          text-sm
                          text-gray-500
                        "
                      >

                        {
                          formatStatus(
                            job.employment_type
                            .replace("_"," ")
                          )
                        }

                      </p>




                      {
                        job.description && (

                          <p
                            className="
                              mt-4
                              text-sm
                              text-gray-600
                              line-clamp-2
                            "
                          >

                            {job.description}

                          </p>

                        )
                      }



                    </div>






                    <div
                      className="
                        flex
                        flex-col
                        items-start
                        md:items-end
                        gap-4
                      "
                    >


                      <Badge>

                        {
                          formatStatus(
                            job.status
                          )
                        }

                      </Badge>




                      <div
                        className="
                          flex
                          flex-wrap
                          gap-2
                        "
                      >


                        <Link
                          to={`/employer/jobs/${job.id}/edit`}
                        >

                          <Button
                            variant="outline"
                          >

                            Edit

                          </Button>

                        </Link>




                        {
                          (
                            job.status==="draft"
                            ||
                            job.status==="closed"
                          )

                          &&

                          (

                            <Button

                              onClick={() =>
                                setJobToPublish(
                                  job.id
                                )
                              }

                            >

                              {
                                job.status==="closed"
                                ?
                                "Republish"
                                :
                                "Publish"
                              }


                            </Button>

                          )

                        }






                        {
                          job.status==="published"

                          &&

                          (

                            <Button

                              variant="outline"

                              onClick={() =>
                                setJobToClose(
                                  job.id
                                )
                              }

                            >

                              Close

                            </Button>

                          )

                        }


                      </div>


                    </div>



                  </div>


                </Card>


              )

            )

          )

        }



        </section>





      </div>




      {
        jobToClose && (

          <ConfirmModal

            title="Close Job?"

            message="Candidates will no longer be able to apply."

            onCancel={() =>
              setJobToClose(null)
            }

            onConfirm={async()=>{

              await handleClose(
                jobToClose
              );

              setJobToClose(null);

            }}

          />

        )
      }





      {
        jobToPublish && (

          <ConfirmModal

            title={
              getSelectedJobStatus(jobToPublish)
              ===
              "closed"

              ?

              "Republish Job?"

              :

              "Publish Job?"
            }


            message="
              This will make the job visible to candidates.
            "


            onCancel={() =>
              setJobToPublish(null)
            }


            onConfirm={async()=>{

              await handlePublish(
                jobToPublish
              );

              setJobToPublish(null);

            }}

          />

        )
      }



    </PageContainer>


  );

}