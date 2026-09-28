import {
  useEffect,
  useState,
} from "react";


import {
  useNavigate,
} from "react-router-dom";


import {
  Check,
  CreditCard,
  Sparkles,
} from "lucide-react";


import {
  getPlans,
  createCheckout,
} from "../features/subscriptions/api";


import type {
  SubscriptionPlan,
} from "../features/subscriptions/types";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  getErrorMessage,
} from "../utils/error";


import {
  formatCurrency,
} from "../utils/currency";


import PageContainer from "../components/layout/PageContainer";

import Button from "../components/ui/Button";

import LoadingState from "../components/ui/LoadingState";

import EmptyState from "../components/ui/EmptyState";

import Toast from "../components/ui/Toast";

import Card from "../components/ui/Card";







export default function Pricing() {


  const {
    token,
  } = useAuth();



  const navigate =
    useNavigate();





  const [
    plans,
    setPlans,
  ] = useState<SubscriptionPlan[]>([]);




  const [
    loading,
    setLoading,
  ] = useState(true);




  const [
    error,
    setError,
  ] = useState("");




  const [
    processingPlan,
    setProcessingPlan,
  ] = useState<string | null>(
    null,
  );







  useEffect(() => {


    async function loadPlans() {


      try {


        const data =
          await getPlans();


        setPlans(data);



      } catch(error) {


        setError(
          getErrorMessage(error),
        );



      } finally {


        setLoading(false);


      }


    }



    loadPlans();



  }, []);









  async function handleCheckout(
    planId:string,
  ) {


    if (!token) {


      navigate(
        "/login",
      );


      return;


    }



    try {


      setProcessingPlan(
        planId,
      );



      const response =
        await createCheckout(
          planId,
          token,
        );



      window.location.href =
        response.checkout_url;



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    } finally {


      setProcessingPlan(
        null,
      );


    }


  }









  if(loading) {


    return (

      <PageContainer>

        <LoadingState
          message="Loading subscription plans..."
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
          space-y-12
        "
      >





        <section
          className="
            text-center
            max-w-3xl
            mx-auto
          "
        >


          <div
            className="
              mx-auto
              mb-5
              flex
              size-14
              items-center
              justify-center
              rounded-2xl
              bg-blue-50
              text-blue-600
            "
          >

            <CreditCard
              className="size-7"
            />

          </div>



          <p
            className="
              text-sm
              font-semibold
              text-blue-600
            "
          >

            Employer subscription plans

          </p>



          <h1
            className="
              mt-3
              text-4xl
              md:text-5xl
              font-bold
              tracking-tight
            "
          >

            Choose your employer plan

          </h1>



          <p
            className="
              mt-5
              text-gray-600
              text-lg
              leading-8
            "
          >

            Scale your hiring workflow with tools
            designed to help employers discover
            and manage candidates efficiently.

          </p>



        </section>









        {
          error && (

            <Toast

              message={error}

              type="error"

            />

          )
        }









        {
          plans.length === 0 ? (


            <EmptyState

              title="No plans available"

              description="
                Subscription plans are currently unavailable.
              "

            />


          ) : (


            <section
              className="
                grid
                gap-6
                md:grid-cols-2
                lg:grid-cols-3
                items-start
              "
            >



              {
                plans.map(
                  (
                    plan,
                    index,
                  ) => {


                    const popular =
                      plans.length > 2 &&
                      index === 1;



                    return (

                      <Card

                        key={
                          plan.id
                        }

                        className={`
                          relative
                          flex
                          flex-col
                          p-7
                          transition
                          hover:shadow-xl
                          ${
                            popular
                            ?
                            "border-blue-500 shadow-lg"
                            :
                            "border-gray-200"
                          }
                        `}

                      >



                        {
                          popular && (

                            <div
                              className="
                                absolute
                                -top-3
                                left-6
                                rounded-full
                                bg-blue-600
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                text-white
                              "
                            >

                              Most Popular

                            </div>

                          )
                        }





                        <div
                          className="
                            flex
                            flex-col
                            h-full
                            gap-6
                          "
                        >





                          <div>


                            <div
                              className="
                                flex
                                items-center
                                gap-2
                              "
                            >

                              {
                                popular &&
                                <Sparkles
                                  className="
                                    size-5
                                    text-blue-600
                                  "
                                />
                              }


                              <h2
                                className="
                                  text-2xl
                                  font-bold
                                "
                              >

                                {plan.name}

                              </h2>


                            </div>





                            <p
                              className="
                                mt-3
                                text-gray-600
                                min-h-12
                              "
                            >

                              {plan.description}

                            </p>


                          </div>









                          <div>


                            <p
                              className="
                                text-4xl
                                font-bold
                              "
                            >

                              {
                                formatCurrency(
                                  plan.price,
                                  plan.currency,
                                )
                              }


                            </p>



                            <p
                              className="
                                text-sm
                                text-gray-500
                                mt-1
                              "
                            >

                              per {plan.billing_interval}

                            </p>


                          </div>









                          <div
                            className="
                              flex-1
                              space-y-3
                              border-t
                              pt-5
                            "
                          >


                            {
                              plan.features.map(
                                (
                                  feature,
                                  index,
                                ) => (


                                  <div

                                    key={
                                      index
                                    }

                                    className="
                                      flex
                                      gap-3
                                      text-sm
                                      text-gray-600
                                    "

                                  >


                                    <Check

                                      className="
                                        size-4
                                        mt-0.5
                                        text-blue-600
                                      "

                                    />



                                    <span>


                                      {
                                        feature.job_limit === -1
                                        ?
                                        "Unlimited active jobs"
                                        :
                                        `${feature.job_limit} active jobs`
                                      }



                                      {
                                        feature.featured_jobs &&
                                        " • Featured jobs"
                                      }



                                      {
                                        feature.analytics &&
                                        " • Analytics"
                                      }


                                    </span>



                                  </div>


                                )
                              )
                            }


                          </div>









                          <Button

                            disabled={
                              processingPlan === plan.id
                            }


                            onClick={() =>
                              handleCheckout(
                                plan.id,
                              )
                            }


                            className={
                              popular
                              ?
                              "bg-blue-600 hover:bg-blue-700"
                              :
                              ""
                            }

                          >


                            {
                              processingPlan === plan.id
                              ?
                              "Processing..."
                              :
                              "Subscribe Now"
                            }


                          </Button>





                        </div>




                      </Card>


                    );


                  }
                )
              }



            </section>


          )
        }





      </div>


    </PageContainer>


  );


}