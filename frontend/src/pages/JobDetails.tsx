import {
  useEffect,
  useState,
} from "react";


import {
  useParams,
  useNavigate,
} from "react-router-dom";


import {
  getJobById,
} from "../features/jobs/api";


import type {
  Job,
} from "../features/jobs/types";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  applyToJob,
} from "../features/applications/api";


import Toast from "../components/ui/Toast";


import {
  getErrorMessage,
} from "../utils/error";



export default function JobDetails() {


  const {
    id,
  } = useParams();



  const {
    token,
  } = useAuth();



  const navigate =
    useNavigate();





  const [
    job,
    setJob,
  ] = useState<Job | null>(null);



  const [
    loading,
    setLoading,
  ] = useState(true);



  const [
    coverLetter,
    setCoverLetter,
  ] = useState("");



  const [
    resume,
    setResume,
  ] = useState<File | null>(null);



  const [
    submitting,
    setSubmitting,
  ] = useState(false);



  const [
    message,
    setMessage,
  ] = useState("");



  const [
    messageType,
    setMessageType,
  ] = useState<"success" | "error">(
    "success",
  );





  useEffect(() => {


    async function loadJob() {


      if (!id) {

        setLoading(false);

        return;

      }



      try {


        const data =
          await getJobById(id);



        setJob(data);



      } finally {


        setLoading(false);


      }


    }



    loadJob();



  }, [id]);









  async function handleApply() {


    if (!token || !id) {

      return;

    }





    if (!resume) {


      setMessageType("error");


      setMessage(
        "Please upload your resume before applying.",
      );


      return;

    }






    try {


      setSubmitting(true);




      await applyToJob(
        token,
        id,
        coverLetter,
        resume,
      );




      setMessageType("success");



      setMessage(
        "Application submitted successfully",
      );





      setTimeout(() => {


        navigate(
          "/candidate/applications",
        );


      }, 1200);




    } catch(error) {


      setMessageType("error");



      setMessage(
        getErrorMessage(error),
      );



    } finally {


      setSubmitting(false);


    }


  }









  if(loading){


    return (

      <p>
        Loading job...
      </p>

    );

  }







  if(!job){


    return (

      <p>
        Job not found
      </p>

    );

  }









  return (


    <main className="min-h-screen p-8">


      <div className="max-w-3xl">





        <button

          className="mb-6 border px-3 py-1 rounded"

          onClick={() =>
            navigate("/jobs")
          }

        >

          ← Back to Jobs

        </button>






        <h1 className="text-3xl font-bold">

          {job.title}

        </h1>





        <p className="mt-2">

          {job.company_name}

        </p>




        <p>

          {job.location}

        </p>





        <p>

          {job.employment_type}

        </p>









        <section className="mt-8">


          <h2 className="text-xl font-bold">

            Description

          </h2>



          <p>

            {job.description}

          </p>


        </section>









        <section className="mt-8">


          <h2 className="text-xl font-bold">

            Requirements

          </h2>



          <p>

            {job.requirements}

          </p>


        </section>









        <section className="mt-8 space-y-4">


          <h2 className="text-xl font-bold">

            Application

          </h2>







          <textarea

            className="border p-2 w-full"

            placeholder="Write a cover letter"

            value={coverLetter}

            onChange={(e) =>
              setCoverLetter(
                e.target.value,
              )
            }

          />









          <div>


            <label className="block mb-2">

              Upload Resume

            </label>





            <input

              type="file"

              accept="
                application/pdf,
                application/msword,
                application/vnd.openxmlformats-officedocument.wordprocessingml.document
              "

              onChange={(e) =>
                setResume(
                  e.target.files?.[0] || null,
                )
              }

              className="border p-2 w-full"

            />



          </div>









          <button


            className="border px-4 py-2"


            disabled={submitting}


            onClick={handleApply}


          >


            {
              submitting
              ?
              "Submitting..."
              :
              "Apply Now"
            }



          </button>









          {message && (


            <Toast

              message={message}

              type={messageType}

            />


          )}





        </section>







      </div>




    </main>


  );


}