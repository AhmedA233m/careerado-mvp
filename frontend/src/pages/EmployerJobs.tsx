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


import {
  getErrorMessage,
} from "../utils/error";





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
    id: string,
  ) {


    if (!token) {
      return;
    }



    await publishEmployerJob(
      token,
      id,
    );



    await loadJobs();

  }








  async function handleClose(
    id: string,
  ) {


    if (!token) {
      return;
    }



    await closeEmployerJob(
      token,
      id,
    );



    await loadJobs();

  }









  function getSelectedJobStatus(
    id: string | null,
  ) {

    return jobs.find(
      (job) =>
        job.id === id,
    )?.status;

  }







  if (loading) {

    return (

      <p>
        Loading jobs...
      </p>

    );

  }







  return (

    <main className="min-h-screen p-8">


      <div className="max-w-4xl mx-auto">



        {
          error && (

            <div className="border p-3 rounded mb-6">

              {error}

            </div>

          )
        }





        <div className="flex justify-between items-center">


          <h1 className="text-3xl font-bold">
            My Jobs
          </h1>





          <Link
            to="/employer/jobs/create"
            className="border px-4 py-2 rounded"
          >
            Create Job
          </Link>



        </div>









        <div className="mt-8 space-y-4">


          {
            jobs.map((job) => (


              <div
                key={job.id}
                className="border rounded p-5"
              >



                <h2 className="text-xl font-bold">
                  {job.title}
                </h2>





                <p>
                  Status:
                  {" "}
                  {job.status}
                </p>





                <p>
                  {job.location}
                </p>







                <div className="mt-4 flex gap-3">



                  <Link
                    to={`/employer/jobs/${job.id}/edit`}
                    className="border px-3 py-1 rounded"
                  >
                    Edit
                  </Link>






                  {
                    (
                      job.status === "draft" ||
                      job.status === "closed"
                    ) && (


                      <button
                        className="border px-3 py-1 rounded"
                        onClick={() =>
                          setJobToPublish(job.id)
                        }
                      >

                        {
                          job.status === "closed"
                            ? "Republish"
                            : "Publish"
                        }

                      </button>


                    )
                  }







                  {
                    job.status === "published" && (


                      <button
                        className="border px-3 py-1 rounded"
                        onClick={() =>
                          setJobToClose(job.id)
                        }
                      >

                        Close

                      </button>


                    )
                  }




                </div>





              </div>


            ))
          }



        </div>






      </div>









      {
        jobToClose && (


          <ConfirmModal


            title="Close Job?"



            message={
              "Are you sure you want to close this job? Candidates will no longer be able to see or apply for it."
            }



            onCancel={() =>
              setJobToClose(null)
            }





            onConfirm={async () => {


              try {


                await handleClose(
                  jobToClose,
                );



                setJobToClose(null);



              } catch(error) {


                setError(
                  getErrorMessage(error),
                );


              }



            }}



          />


        )
      }









      {
        jobToPublish && (


          <ConfirmModal



            title={
              getSelectedJobStatus(
                jobToPublish,
              ) === "closed"
                ? "Republish Job?"
                : "Publish Job?"
            }




            message={
              getSelectedJobStatus(
                jobToPublish,
              ) === "closed"
                ? "This will make the job visible to candidates again."
                : "This will make the job visible to candidates and allow applications."
            }







            onCancel={() =>
              setJobToPublish(null)
            }







            onConfirm={async () => {


              try {


                await handlePublish(
                  jobToPublish,
                );



                setJobToPublish(null);



              } catch(error) {


                setError(
                  getErrorMessage(error),
                );


              }



            }}



          />


        )
      }






    </main>

  );

}