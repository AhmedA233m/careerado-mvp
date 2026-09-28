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


import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Search,
  XCircle,
} from "lucide-react";


import PageContainer from "../components/layout/PageContainer";

import Card from "../components/ui/Card";

import Badge from "../components/ui/Badge";

import Button from "../components/ui/Button";

import LoadingState from "../components/ui/LoadingState";

import EmptyState from "../components/ui/EmptyState";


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





function statusVariant(
  status:string,
) {

  if(status==="accepted") {
    return "success";
  }


  if(status==="rejected") {
    return "danger";
  }


  return "default";

}





export default function CandidateApplications() {


  const {
    token,
  } = useAuth();



  const [
    applications,
    setApplications,
  ] = useState<Application[]>([]);



  const [
    loading,
    setLoading,
  ] = useState(true);



  const [
    error,
    setError,
  ] = useState("");





  useEffect(()=>{


    async function loadApplications(){


      if(!token){
        return;
      }


      try {


        const data =
          await getMyApplications(
            token,
          );


        setApplications(data);



      }
      catch(error){


        setError(
          getErrorMessage(error),
        );


      }
      finally{


        setLoading(false);


      }


    }



    loadApplications();


  },[token]);








  if(loading){


    return (

      <PageContainer>

        <LoadingState
          message="Loading applications..."
        />

      </PageContainer>

    );

  }







  const reviewing =
    applications.filter(
      item =>
        item.status==="reviewing"
    ).length;



  const accepted =
    applications.filter(
      item =>
        item.status==="accepted"
    ).length;



  const rejected =
    applications.filter(
      item =>
        item.status==="rejected"
    ).length;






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
            flex
            flex-col
            sm:flex-row
            sm:items-end
            justify-between
            gap-5
          "
        >


          <div>


            <p
              className="
                text-sm
                font-semibold
                text-blue-600
              "
            >
              Candidate workspace
            </p>



            <h1
              className="
                mt-2
                text-4xl
                font-bold
                tracking-tight
              "
            >
              My Applications
            </h1>



            <p
              className="
                mt-3
                text-gray-600
                max-w-xl
              "
            >
              Track every opportunity from your first application to your next career move.
            </p>


          </div>





          <Button>


            <Search
              className="
                h-4
                w-4
              "
            />


            Find Jobs


          </Button>




        </section>







        {
          error && (

            <div
              className="
                rounded-xl
                border
                border-red-200
                bg-red-50
                px-4
                py-3
                text-sm
                text-red-700
              "
            >

              {error}

            </div>

          )
        }









        <section
          className="
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-4
          "
        >



          <StatCard

            title="Total Applications"

            value={applications.length}

            icon={
              BriefcaseBusiness
            }

          />



          <StatCard

            title="Under Review"

            value={reviewing}

            icon={
              Clock3
            }

          />



          <StatCard

            title="Accepted"

            value={accepted}

            icon={
              CheckCircle2
            }

          />



          <StatCard

            title="Rejected"

            value={rejected}

            icon={
              XCircle
            }

          />


        </section>









        {
          applications.length===0

          ?

          <EmptyState

            title="No applications yet"

            description="
              Start exploring jobs and submit your first application.
            "

          />


          :


          <Card
            className="
              overflow-hidden
              p-0
            "
          >


            <div
              className="
                border-b
                px-6
                py-5
              "
            >

              <h2
                className="
                  text-xl
                  font-bold
                "
              >
                Application History
              </h2>


              <p
                className="
                  mt-1
                  text-sm
                  text-gray-500
                "
              >
                Your submitted job applications.
              </p>


            </div>





            <div>


            {
              applications.map(
                application=>(


                  <div

                    key={
                      application.id
                    }

                    className="
                      flex
                      flex-col
                      sm:flex-row
                      sm:items-center
                      gap-4
                      justify-between
                      border-b
                      last:border-none
                      px-6
                      py-5
                    "

                  >



                    <div
                      className="
                        flex
                        gap-4
                      "
                    >



                      <div
                        className="
                          h-11
                          w-11
                          rounded-xl
                          bg-blue-50
                          text-blue-600
                          flex
                          items-center
                          justify-center
                          font-bold
                        "
                      >

                        {
                          application.company_name
                          .slice(0,2)
                          .toUpperCase()
                        }

                      </div>





                      <div>


                        <h3
                          className="
                            font-bold
                            text-lg
                          "
                        >

                          {
                            application.job_title
                          }

                        </h3>



                        <p
                          className="
                            text-gray-600
                            font-medium
                          "
                        >

                          {
                            application.company_name
                          }

                        </p>




                        <div
                          className="
                            mt-2
                            flex
                            flex-wrap
                            gap-3
                            text-sm
                            text-gray-500
                          "
                        >

                          {
                            application.location && (

                              <span className="flex items-center gap-1">

                                <MapPin className="h-4 w-4"/>

                                {
                                  application.location
                                }

                              </span>

                            )
                          }



                          <span className="flex items-center gap-1">

                            <CalendarDays className="h-4 w-4"/>

                            {
                              new Date(
                                application.created_at
                              )
                              .toLocaleDateString()
                            }

                          </span>



                        </div>


                      </div>


                    </div>





                    <Badge
                      variant={
                        statusVariant(
                          application.status
                        )
                      }
                    >

                      {
                        formatStatus(
                          application.status
                        )
                      }

                    </Badge>





                  </div>


                )
              )
            }


            </div>



          </Card>


        }





      </div>


    </PageContainer>


  );

}







function StatCard({
  title,
  value,
  icon:Icon,
}:{
  title:string;
  value:number;
  icon:any;
}){


  return (

    <Card>


      <div
        className="
          flex
          justify-between
          items-start
        "
      >


        <div
          className="
            h-10
            w-10
            rounded-xl
            bg-blue-50
            text-blue-600
            flex
            items-center
            justify-center
          "
        >

          <Icon className="h-5 w-5"/>

        </div>



        <span
          className="
            text-3xl
            font-bold
          "
        >

          {value}

        </span>


      </div>



      <p
        className="
          mt-4
          text-sm
          text-gray-500
        "
      >

        {title}

      </p>



    </Card>

  );


}