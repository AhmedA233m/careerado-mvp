import {
  useEffect,
  useState,
} from "react";


import type {
  FormEvent,
} from "react";


import {
  useNavigate,
  useParams,
} from "react-router-dom";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  createEmployerJob,
  getEmployerJob,
  updateEmployerJob,
} from "../features/employerJobs/api";


import Card from "../components/ui/Card";

import LoadingState from "../components/ui/LoadingState";

import PageContainer from "../components/layout/PageContainer";

import Button from "../components/ui/Button";


import {
  getErrorMessage,
} from "../utils/error";





type EmploymentType =
  | "full_time"
  | "part_time"
  | "contract"
  | "internship";









export default function EmployerJobForm() {



  const {
    token,
  } = useAuth();




  const navigate =
    useNavigate();




  const {
    id,
  } = useParams();




  const editing =
    Boolean(id);








  const [
    title,
    setTitle,
  ] = useState("");




  const [
    description,
    setDescription,
  ] = useState("");




  const [
    requirements,
    setRequirements,
  ] = useState("");




  const [
    location,
    setLocation,
  ] = useState("");




  const [
    employmentType,
    setEmploymentType,
  ] = useState<EmploymentType>(
    "full_time",
  );







  const [
    loading,
    setLoading,
  ] = useState(
    editing,
  );




  const [
    saving,
    setSaving,
  ] = useState(false);




  const [
    error,
    setError,
  ] = useState("");




  const [
    validationError,
    setValidationError,
  ] = useState("");




  const [
    success,
    setSuccess,
  ] = useState("");









  const completion =
    [
      title,
      description,
      requirements,
      location,
      employmentType,
    ]
      .filter(Boolean)
      .length * 20;













  useEffect(() => {



    async function loadJob() {



      if(
        !editing ||
        !token ||
        !id
      ){

        setLoading(false);

        return;

      }






      try {



        const job =
          await getEmployerJob(
            token,
            id,
          );





        setTitle(
          job.title,
        );




        setDescription(
          job.description ?? "",
        );




        setRequirements(
          job.requirements ?? "",
        );




        setLocation(
          job.location ?? "",
        );




        setEmploymentType(
          job.employment_type as EmploymentType,
        );





      } catch(error) {



        setError(
          getErrorMessage(error),
        );




      } finally {



        setLoading(false);



      }



    }






    loadJob();




  },[
    editing,
    token,
    id,
  ]);














  async function submit(
    event: FormEvent,
  ) {



    event.preventDefault();






    if(!token){

      return;

    }






    setValidationError("");






    if(!title.trim()){



      setValidationError(
        "Job title is required.",
      );



      return;


    }






    if(!description.trim()){



      setValidationError(
        "Job description is required.",
      );



      return;


    }







    try {



      setSaving(true);

      setError("");







      const payload = {



        title,



        description,



        requirements,



        location,



        employment_type:
          employmentType,



      };









      if(
        editing &&
        id
      ){



        await updateEmployerJob(
          token,
          id,
          payload,
        );




      } else {



        await createEmployerJob(
          token,
          payload,
        );



      }








      setSuccess(

        editing

        ?

        "Job updated successfully."

        :

        "Job created successfully."

      );








      setTimeout(() => {



        navigate(
          "/employer/jobs",
        );



      },800);







    } catch(error) {



      setError(
        getErrorMessage(error),
      );




    } finally {



      setSaving(false);



    }



  }












  if(loading){



    return(



      <PageContainer>


        <LoadingState

          message="Loading job..."

        />



      </PageContainer>



    );



  }









  return(



    <PageContainer>





      <div

        className="

          max-w-4xl

          mx-auto

          space-y-8

        "

      >







        <Button

          variant="secondary"

          onClick={() =>
            navigate(
              "/employer/jobs",
            )
          }

        >

          ← Back to Jobs


        </Button>









        <div>


          <p

            className="

              text-sm

              font-semibold

              text-blue-700

            "

          >

            Employer workspace


          </p>






          <h1

            className="

              mt-2

              text-4xl

              font-bold

              tracking-tight

              text-slate-950

            "

          >


            {
              editing

              ?

              "Edit job posting"

              :

              "Create a job posting"

            }


          </h1>







          <p

            className="

              mt-3

              text-slate-600

              max-w-2xl

            "

          >


            {
              editing

              ?

              "Update your opportunity details and keep candidates informed."

              :

              "Create an opportunity and start receiving applications from qualified candidates."

            }


          </p>







          <div

            className="

              mt-6

              max-w-md

            "

          >


            <div

              className="

                flex

                justify-between

                text-sm

                mb-2

                text-slate-600

              "

            >

              <span>
                Job completion
              </span>


              <span>
                {completion}%
              </span>


            </div>





            <div

              className="

                h-2

                rounded-full

                bg-slate-200

                overflow-hidden

              "

            >


              <div

                className="

                  h-full

                  bg-blue-600

                  transition-all

                "

                style={{
                  width:`${completion}%`,
                }}

              />


            </div>


          </div>



        </div>

        {
          (error || validationError || success) && (

            <Card>

              {
                error && (

                  <p
                    className="
                      text-red-600
                      text-sm
                    "
                  >
                    {error}
                  </p>

                )
              }


              {
                validationError && (

                  <p
                    className="
                      text-red-600
                      text-sm
                    "
                  >
                    {validationError}
                  </p>

                )
              }


              {
                success && (

                  <p
                    className="
                      text-green-600
                      text-sm
                    "
                  >
                    {success}
                  </p>

                )
              }

            </Card>

          )
        }









        <form

          onSubmit={submit}

          className="
            space-y-6
          "

        >









          <Card>


            <h2

              className="
                text-xl
                font-bold
                mb-5
              "

            >

              Job details

            </h2>





            <div

              className="
                space-y-5
              "

            >



              <div>


                <label

                  className="
                    block
                    text-sm
                    font-medium
                    mb-2
                  "

                >

                  Job title

                </label>



                <input

                  value={title}

                  onChange={(event) =>
                    setTitle(
                      event.target.value,
                    )
                  }

                  placeholder="Frontend Developer"

                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    py-3
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "

                />


              </div>










              <div>


                <label

                  className="
                    block
                    text-sm
                    font-medium
                    mb-2
                  "

                >

                  Employment type

                </label>





                <select

                  value={employmentType}

                  onChange={(event) =>
                    setEmploymentType(
                      event.target.value as EmploymentType,
                    )
                  }

                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    py-3
                    bg-white
                    outline-none
                    focus:border-blue-500
                  "

                >

                  <option value="full_time">
                    Full time
                  </option>


                  <option value="part_time">
                    Part time
                  </option>


                  <option value="contract">
                    Contract
                  </option>


                  <option value="internship">
                    Internship
                  </option>


                </select>


              </div>









              <div>


                <label

                  className="
                    block
                    text-sm
                    font-medium
                    mb-2
                  "

                >

                  Location

                </label>





                <input


                  value={location}


                  onChange={(event) =>
                    setLocation(
                      event.target.value,
                    )
                  }



                  placeholder="Lahore, Pakistan"


                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    py-3
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "


                />


              </div>




            </div>



          </Card>















          <Card>


            <h2

              className="
                text-xl
                font-bold
                mb-5
              "

            >

              Description

            </h2>





            <textarea


              value={description}


              onChange={(event) =>
                setDescription(
                  event.target.value,
                )
              }


              placeholder="
                Describe the role, responsibilities, and expectations.
              "


              className="
                min-h-48
                w-full
                resize-y
                rounded-xl
                border
                border-slate-200
                px-4
                py-3
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
              "


            />



          </Card>














          <Card>


            <h2

              className="
                text-xl
                font-bold
                mb-5
              "

            >

              Requirements

            </h2>





            <textarea


              value={requirements}


              onChange={(event) =>
                setRequirements(
                  event.target.value,
                )
              }



              placeholder="
                Add required skills, experience, and qualifications.
              "



              className="
                min-h-40
                w-full
                resize-y
                rounded-xl
                border
                border-slate-200
                px-4
                py-3
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
              "



            />



          </Card>














          <Card>


            <div

              className="
                flex
                flex-col
                gap-4
                sm:flex-row
                sm:justify-between
                sm:items-center
              "

            >


              <div>


                <h2

                  className="
                    text-xl
                    font-bold
                  "

                >

                  Publish opportunity

                </h2>



                <p

                  className="
                    mt-1
                    text-sm
                    text-slate-600
                  "

                >

                  Review your information before saving.

                </p>



              </div>







              <Button


                disabled={saving}


                type="submit"



              >

                {
                  saving

                  ?

                  "Saving..."

                  :

                  editing

                  ?

                  "Update Job"

                  :

                  "Create Job"

                }


              </Button>



            </div>



          </Card>









        </form>









      </div>


    </PageContainer>


  );

}