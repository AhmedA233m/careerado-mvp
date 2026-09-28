import {
  useEffect,
  useState,
} from "react";


import {
  useNavigate,
  useParams,
} from "react-router-dom";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  getEmployerApplicationById,
  updateApplicationStatus,
} from "../features/employerApplications/api";


import type {
  EmployerApplication,
} from "../features/employerApplications/types";


import ConfirmModal from "../components/ui/ConfirmModal";

import CandidateSummary from "../components/application/CandidateSummary";
import SkillsCard from "../components/application/SkillsCard";
import EducationCard from "../components/application/EducationCard";
import ExperienceCard from "../components/application/ExperienceCard";
import CertificationCard from "../components/application/CertificationCard";
import ResumeCard from "../components/application/ResumeCard";
import ApplicationStatusCard from "../components/application/ApplicationStatusCard";


import PageContainer from "../components/layout/PageContainer";

import Button from "../components/ui/Button";

import LoadingState from "../components/ui/LoadingState";

import EmptyState from "../components/ui/EmptyState";

import Card from "../components/ui/Card";


import {
  getErrorMessage,
} from "../utils/error";





type ApplicationStatus =
  | "submitted"
  | "reviewing"
  | "accepted"
  | "rejected";





function formatStatus(
  status:string,
) {

  return (
    status.charAt(0).toUpperCase()
    +
    status.slice(1)
  );

}







export default function EmployerApplicationDetails() {


  const {
    id,
  } = useParams();



  const navigate =
    useNavigate();



  const {
    token,
  } = useAuth();





  const [
    application,
    setApplication,
  ] = useState<EmployerApplication | null>(
    null,
  );



  const [
    loading,
    setLoading,
  ] = useState(true);



  const [
    error,
    setError,
  ] = useState("");



  const [
    selectedStatus,
    setSelectedStatus,
  ] = useState<ApplicationStatus | null>(
    null,
  );







  async function loadApplication() {


    if (!token || !id) {
      return;
    }


    try {


      const data =
        await getEmployerApplicationById(
          token,
          id,
        );


      setApplication(data);



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    } finally {


      setLoading(false);


    }


  }







  useEffect(() => {


    loadApplication();


  }, [
    token,
    id,
  ]);







  async function changeStatus(
    status:ApplicationStatus,
  ) {


    if (!token || !id) {
      return;
    }


    try {


      await updateApplicationStatus(
        token,
        id,
        status,
      );


      setSelectedStatus(null);


      await loadApplication();



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }







  if(loading){


    return (

      <PageContainer>

        <LoadingState
          message="Loading application..."
        />

      </PageContainer>

    );

  }







  if(!application){


    return (

      <PageContainer>


        <EmptyState

          title="Application not found"

          description="
            The application you are looking for does not exist.
          "

        />


        <div className="mt-4">

          <Button

            variant="outline"

            onClick={() =>
              navigate(
                "/employer/applications",
              )
            }

          >

            Back to Applications

          </Button>


        </div>


      </PageContainer>

    );


  }








  return (


    <PageContainer>


      <div
        className="
          max-w-7xl
          mx-auto
          space-y-6
        "
      >





        <Button

          variant="ghost"

          className="
            w-fit
            px-0
            text-slate-600
            hover:bg-transparent
            hover:text-blue-700
          "

          onClick={() =>
            navigate(
              "/employer/applications",
            )
          }

        >

          ← Back to Applications

        </Button>








        <Card

          className="
            rounded-2xl
            border-slate-200
            shadow-sm
          "

        >

          <div
            className="
              flex
              flex-col
              gap-6
              lg:flex-row
              lg:justify-between
              lg:items-start
            "
          >


            <div
              className="
                flex
                items-start
                gap-5
              "
            >


              <div
                className="
                  flex
                  size-20
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-100
                  text-2xl
                  font-bold
                  text-blue-700
                "
              >

                {
                  application.candidate_name
                    .split(" ")
                    .map(
                      item =>
                        item[0]
                    )
                    .join("")
                    .slice(0,2)
                }


              </div>




              <div>


                <p
                  className="
                    text-sm
                    font-semibold
                    text-blue-700
                  "
                >

                  Candidate

                </p>


                <h1
                  className="
                    mt-1
                    text-3xl
                    font-bold
                    tracking-tight
                  "
                >

                  {
                    application.candidate_name
                  }

                </h1>



                <p
                  className="
                    mt-2
                    text-slate-600
                  "
                >

                  {
                    application.candidate_headline
                  }

                </p>


              </div>



            </div>




            <ApplicationStatusCard

              status={
                application.status
              }

            />


          </div>


        </Card>








        <div
          className="
            grid
            gap-6
            lg:grid-cols-[minmax(0,1fr)_320px]
          "
        >



          <div
            className="
              flex
              flex-col
              gap-6
            "
          >




            <Card
              className="
                rounded-2xl
                border-slate-200
                shadow-sm
              "
            >

              <h2
                className="
                  text-xl
                  font-bold
                "
              >

                Application Management

              </h2>


              <p
                className="
                  mt-2
                  text-sm
                  text-slate-600
                "
              >

                Update the candidate's application progress.

              </p>




              <div
                className="
                  mt-6
                  flex
                  flex-wrap
                  gap-3
                "
              >


                {
                  application.status === "submitted" && (

                    <Button

                      onClick={() =>
                        setSelectedStatus(
                          "reviewing",
                        )
                      }

                    >

                      Move to Reviewing

                    </Button>

                  )
                }




                {
                  application.status === "reviewing" && (

                    <>


                      <Button

                        onClick={() =>
                          setSelectedStatus(
                            "accepted",
                          )
                        }

                      >

                        Accept Candidate

                      </Button>




                      <Button

                        variant="outline"

                        onClick={() =>
                          setSelectedStatus(
                            "rejected",
                          )
                        }

                      >

                        Reject Candidate

                      </Button>


                    </>

                  )
                }



                {
                  application.status !== "submitted"
                  &&
                  application.status !== "reviewing"
                  &&
                  (

                    <p
                      className="
                        text-slate-600
                      "
                    >

                      This application has reached a final status.

                    </p>

                  )
                }


              </div>


            </Card>






            <CandidateSummary

              name={
                application.candidate_name
              }

              email={
                application.candidate_email
              }

              headline={
                application.candidate_headline
              }

              location={
                application.candidate_location
              }

              bio={
                application.candidate_bio
              }

            />





            <SkillsCard

              skills={
                application.skills
              }

            />





            <ExperienceCard

              experiences={
                application.work_experience
              }

            />


          </div>








          <aside
            className="
              flex
              flex-col
              gap-6
            "
          >


            <EducationCard

              education={
                application.education
              }

            />



            <CertificationCard

              certifications={
                application.certifications
              }

            />



            <ResumeCard

              resumeUrl={
                application.resume_url
              }

            />


          </aside>



        </div>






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



      </div>







      {
        selectedStatus
        &&
        (

          <ConfirmModal


            title="Update Application Status?"


            message={
              `Change application status to ${formatStatus(selectedStatus)}?`
            }


            onCancel={() =>
              setSelectedStatus(null)
            }


            onConfirm={() =>
              changeStatus(
                selectedStatus,
              )
            }


          />

        )
      }





    </PageContainer>


  );


}