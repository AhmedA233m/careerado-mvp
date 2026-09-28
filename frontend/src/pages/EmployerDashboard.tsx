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
  getEmployerDashboard,
} from "../features/employerDashboard/api";


import type {
  EmployerDashboard as EmployerDashboardType,
} from "../features/employerDashboard/types";


import {
  getErrorMessage,
} from "../utils/error";


import PageContainer from "../components/layout/PageContainer";

import Card from "../components/ui/Card";

import Badge from "../components/ui/Badge";

import Button from "../components/ui/Button";

import LoadingState from "../components/ui/LoadingState";

import EmptyState from "../components/ui/EmptyState";


import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileText,
  Users,
  XCircle,
  Building2,
  Sparkles,
} from "lucide-react";





function formatStatus(
  status:string,
){

  return (
    status.charAt(0).toUpperCase()
    +
    status.slice(1)
  );

}





export default function EmployerDashboard(){


  const {
    token,
  } = useAuth();




  const [
    dashboard,
    setDashboard,
  ] =
  useState<EmployerDashboardType | null>(
    null
  );



  const [
    loading,
    setLoading,
  ] =
  useState(true);



  const [
    error,
    setError,
  ] =
  useState("");





  useEffect(()=>{


    async function load(){


      if(!token){
        return;
      }



      try{


        const data =
          await getEmployerDashboard(
            token
          );


        setDashboard(data);



      }
      catch(error){


        setError(
          getErrorMessage(error)
        );


      }
      finally{

        setLoading(false);

      }


    }



    load();


  },[token]);







  if(loading){

    return (

      <PageContainer>

        <LoadingState
          message="Loading employer dashboard..."
        />

      </PageContainer>

    );

  }






  if(error){

    return (

      <PageContainer>

        <EmptyState

          title="Unable to load dashboard"

          description={error}

        />

      </PageContainer>

    );

  }







  if(!dashboard){

    return (

      <PageContainer>

        <EmptyState

          title="Dashboard unavailable"

          description="No employer dashboard data found."

        />

      </PageContainer>

    );

  }








  return (

    <PageContainer>


      <div
        className="
          max-w-7xl
          mx-auto
          space-y-8
        "
      >




        {/* HERO */}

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
            md:flex-row
            md:justify-between
            gap-6
          "
        >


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
              "
            >
              Build your hiring pipeline
            </h1>



            <p
              className="
                mt-3
                text-gray-600
                max-w-xl
              "
            >
              Create jobs, review candidates,
              and manage your hiring process
              from one place.
            </p>


          </div>




          <div
            className="
              flex
              gap-3
              flex-wrap
            "
          >

            <Link
              to="/employer/jobs/create"
            >

              <Button>

                Create Job

              </Button>

            </Link>




            <Link
              to="/employer/applications"
            >

              <Button
                variant="outline"
              >

                Applicants

              </Button>

            </Link>


          </div>


        </section>









        {/* STATS */}


        <section
          className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-4
          "
        >



          <StatCard
            title="Total Jobs"
            value={dashboard.jobs.total}
            icon={BriefcaseBusiness}
          />


          <StatCard
            title="Published"
            value={dashboard.jobs.published}
            icon={CheckCircle2}
          />


          <StatCard
            title="Draft Jobs"
            value={dashboard.jobs.draft}
            icon={FileText}
          />


          <StatCard
            title="Applications"
            value={dashboard.applications.total}
            icon={Users}
          />


        </section>








        {/* APPLICATION STATUS */}


        <section
          className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-4
          "
        >


          <StatCard

            title="Submitted"

            value={
              dashboard.applications.submitted
            }

            icon={Clock3}

          />



          <StatCard

            title="Reviewing"

            value={
              dashboard.applications.reviewing
            }

            icon={Clock3}

          />



          <StatCard

            title="Accepted"

            value={
              dashboard.applications.accepted
            }

            icon={CheckCircle2}

          />



          <StatCard

            title="Rejected"

            value={
              dashboard.applications.rejected
            }

            icon={XCircle}

          />



        </section>










        {/* COMPANY PROFILE */}


        <Card
          className="
            bg-blue-50
            border-blue-100
          "
        >


          <div
            className="
              flex
              flex-col
              md:flex-row
              md:justify-between
              md:items-center
              gap-5
            "
          >


            <div>

              <h2
                className="
                  text-xl
                  font-bold
                "
              >
                Complete your company profile
              </h2>


              <p
                className="
                  mt-2
                  text-gray-600
                "
              >
                Add company information to attract better candidates.
              </p>

            </div>



            <Link
              to="/employer/company"
            >

              <Button>

                <Building2 className="mr-2 size-4"/>

                Manage Profile

              </Button>


            </Link>


          </div>


        </Card>









        {/* SUBSCRIPTION */}


        <Card
          className="
            bg-slate-950
            text-white
          "
        >

          <div
            className="
              flex
              flex-col
              md:flex-row
              md:justify-between
              gap-5
              md:items-center
            "
          >


            <div>


              <Sparkles
                className="
                  mb-3
                  text-blue-400
                "
              />


              <h2
                className="
                  text-xl
                  font-bold
                "
              >
                Unlock more hiring opportunities
              </h2>


              <p
                className="
                  mt-2
                  text-slate-300
                "
              >
                Manage your subscription and access additional recruiting features.
              </p>


            </div>



            <Link
              to="/subscription"
            >

              <Button>

                Manage Subscription

              </Button>

            </Link>


          </div>


        </Card>









        {/* RECENT APPLICATIONS */}


        <section>


          <div
            className="
              flex
              justify-between
              items-center
              mb-4
            "
          >

            <h2
              className="
                text-2xl
                font-bold
              "
            >
              Recent Applications
            </h2>



            <Link
              to="/employer/applications"
              className="
                text-blue-700
                font-semibold
              "
            >
              View all
            </Link>


          </div>






          {
            dashboard.recent_applications.length === 0

            ?

            <EmptyState

              title="No applications yet"

              description="Applications from candidates will appear here."

            />


            :


            <div
              className="
                space-y-4
              "
            >


              {
                dashboard.recent_applications.map(
                  application=>(


                    <Card
                      key={application.id}
                    >


                      <div
                        className="
                          flex
                          justify-between
                          gap-4
                          flex-wrap
                        "
                      >


                        <div>


                          <h3
                            className="
                              font-bold
                              text-lg
                            "
                          >
                            {application.candidate_name}
                          </h3>



                          <p
                            className="
                              text-gray-600
                            "
                          >
                            Applied for:
                            {" "}
                            {application.job_title}
                          </p>


                        </div>




                        <Badge>

                          {
                            formatStatus(
                              application.status
                            )
                          }

                        </Badge>


                      </div>


                    </Card>


                  )
                )
              }


            </div>

          }



        </section>



      </div>


    </PageContainer>

  );

}






function StatCard(
{
  title,
  value,
  icon:Icon,
}:{
  title:string;
  value:number;
  icon:any;
}
){


return (

<Card>


<div
className="
flex
items-center
justify-between
"
>


<div>

<p
className="
text-sm
text-gray-500
"
>
{title}
</p>


<p
className="
text-3xl
font-bold
mt-2
"
>
{value}
</p>


</div>



<Icon
className="
size-7
text-blue-700
"
/>


</div>


</Card>

);


}