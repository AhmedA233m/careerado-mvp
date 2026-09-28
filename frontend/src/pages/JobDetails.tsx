import {
  useEffect,
  useState,
} from "react";


import {
  useNavigate,
  useParams,
} from "react-router-dom";


import {
  ArrowLeft,
  BriefcaseBusiness,
  Clock3,
  MapPin,
  Upload,
} from "lucide-react";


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


import PageContainer from "../components/layout/PageContainer";

import Card from "../components/ui/Card";

import Button from "../components/ui/Button";

import Toast from "../components/ui/Toast";

import LoadingState from "../components/ui/LoadingState";

import EmptyState from "../components/ui/EmptyState";

import {
  getErrorMessage,
} from "../utils/error";





function formatLabel(
  value:string,
){

  return value
    .replaceAll("_"," ")
    .replace(
      /\b\w/g,
      (char)=>char.toUpperCase(),
    );

}







export default function JobDetails(){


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
    error,
    setError,
  ] = useState("");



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
  ] = useState<
    "success" | "error"
  >("success");



  const [
    loginMessage,
    setLoginMessage,
  ] = useState("");






  useEffect(()=>{


    async function loadJob(){


      if(!id){

        setLoading(false);

        return;

      }


      try{


        const data =
          await getJobById(id);


        setJob(data);



      }catch(error){


        setError(
          getErrorMessage(error),
        );


      }finally{


        setLoading(false);


      }


    }


    loadJob();


  },[id]);









  async function handleApply(){


    if(!token){

      setLoginMessage(
        "Please login or create an account before applying."
      );

      return;

    }



    if(!id){

      return;

    }



    if(!resume){


      setMessageType("error");


      setMessage(
        "Please upload your resume before applying."
      );


      return;

    }




    try{


      setSubmitting(true);



      await applyToJob(
        token,
        id,
        coverLetter,
        resume,
      );



      setMessageType(
        "success",
      );


      setMessage(
        "Application submitted successfully."
      );



      setTimeout(()=>{


        navigate(
          "/candidate/applications"
        );


      },1200);



    }catch(error){


      setMessageType(
        "error",
      );


      setMessage(
        getErrorMessage(error),
      );



    }finally{


      setSubmitting(false);


    }


  }









  if(loading){


    return (

      <PageContainer>

        <LoadingState />

      </PageContainer>

    );

  }






  if(error){


    return (

      <PageContainer>

        <EmptyState

          title="Unable to load job"

          description={error}

        />

      </PageContainer>

    );

  }






  if(!job){


    return (

      <PageContainer>

        <EmptyState

          title="Job not found"

          description="This job is no longer available."

        />

      </PageContainer>

    );

  }









  return (


    <PageContainer>


      <main
        className="
          space-y-8
          max-w-7xl
          mx-auto
        "
      >



        <section
          className="
            bg-white
            border
            rounded-2xl
            p-8
          "
        >


          <Button

            variant="secondary"

            onClick={() =>
              navigate("/jobs")
            }

          >

            <ArrowLeft className="size-4"/>

            Back to jobs

          </Button>





          <div
            className="
              mt-8
              flex
              flex-col
              lg:flex-row
              justify-between
              gap-8
            "
          >



            <div>


              <div
                className="
                  size-14
                  rounded-2xl
                  bg-blue-50
                  text-blue-600
                  flex
                  items-center
                  justify-center
                "
              >

                <BriefcaseBusiness />

              </div>




              <h1
                className="
                  mt-5
                  text-4xl
                  font-bold
                "
              >

                {job.title}

              </h1>




              <p
                className="
                  mt-3
                  text-xl
                  font-semibold
                  text-gray-700
                "
              >

                {job.company_name}

              </p>





              <div
                className="
                  mt-5
                  flex
                  flex-wrap
                  gap-5
                  text-gray-600
                "
              >

                <span className="flex gap-2 items-center">

                  <MapPin className="size-4 text-blue-600"/>

                  {job.location}

                </span>




                <span className="flex gap-2 items-center">

                  <Clock3 className="size-4 text-blue-600"/>

                  {formatLabel(job.employment_type)}

                </span>


              </div>



            </div>





            <Button

              onClick={() =>
                document
                .getElementById("application")
                ?.scrollIntoView({
                  behavior:"smooth"
                })
              }

            >

              Apply now

            </Button>



          </div>


        </section>









        <section
          className="
            grid
            lg:grid-cols-[1fr_380px]
            gap-8
          "
        >



          <div
            className="
              space-y-6
            "
          >


            <Card>


              <h2
                className="
                  text-xl
                  font-bold
                  mb-4
                "
              >

                About this role

              </h2>



              <p
                className="
                  whitespace-pre-line
                  text-gray-700
                  leading-7
                "
              >

                {job.description}

              </p>


            </Card>





            <Card>


              <h2
                className="
                  text-xl
                  font-bold
                  mb-4
                "
              >

                Requirements

              </h2>



              <p
                className="
                  whitespace-pre-line
                  text-gray-700
                  leading-7
                "
              >

                {job.requirements}

              </p>


            </Card>



          </div>









          <Card
            className="
              h-fit
            "
          >

            <h2
              className="
                text-xl
                font-bold
                mb-2
              "
            >

              Apply for this role

            </h2>



            <p
              className="
                text-sm
                text-gray-500
                mb-6
              "
            >

              Share your details with the hiring team.

            </p>





            <div
              id="application"
              className="
                space-y-5
              "
            >



              <textarea

                value={coverLetter}

                onChange={(e)=>
                  setCoverLetter(
                    e.target.value
                  )
                }

                placeholder="Write a cover letter..."

                className="
                  w-full
                  min-h-36
                  border
                  rounded-xl
                  p-4
                "

              />






              <label
                className="
                  flex
                  items-center
                  gap-3
                  border
                  border-dashed
                  rounded-xl
                  p-4
                  cursor-pointer
                "
              >

                <Upload
                  className="
                    text-blue-600
                  "
                />


                Upload resume


                <input

                  type="file"

                  className="hidden"

                  accept="
                  application/pdf,
                  application/msword,
                  application/vnd.openxmlformats-officedocument.wordprocessingml.document
                  "

                  onChange={(e)=>
                    setResume(
                      e.target.files?.[0] ?? null
                    )
                  }

                />


              </label>




              {
                resume && (

                  <p className="text-sm text-gray-500">

                    {resume.name}

                  </p>

                )
              }





              <Button

                disabled={submitting}

                onClick={handleApply}

                className="
                  w-full
                "

              >

                {
                  submitting
                  ?
                  "Submitting..."
                  :
                  "Submit application"
                }


              </Button>




              {
                message && (

                  <Toast

                    message={message}

                    type={messageType}

                  />

                )
              }




              {
                loginMessage && (

                  <Toast

                    message={loginMessage}

                    type="error"

                  />

                )
              }



            </div>



          </Card>




        </section>


      </main>


    </PageContainer>


  );


}