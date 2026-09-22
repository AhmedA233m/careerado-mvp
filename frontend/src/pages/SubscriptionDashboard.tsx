import {
  useEffect,
  useState,
} from "react";


import {
  useAuth,
} from "../features/auth/AuthContext";


import {
  getCurrentSubscription,
  getPlans,
  createCheckout,
  cancelSubscription,
  getPayments,
} from "../features/subscriptions/api";


import type {
  CurrentSubscription,
  SubscriptionPlan,
  Payment,
} from "../features/subscriptions/types";


import {
  getErrorMessage,
} from "../utils/error";


import {
  formatCurrency,
} from "../utils/currency";





export default function SubscriptionDashboard() {


  const {
    token,
  } = useAuth();




  const [
    subscription,
    setSubscription,
  ] = useState<CurrentSubscription | null>(null);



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
    payments,
    setPayments,
  ] = useState<Payment[]>([]);







  async function loadData() {


    if (!token) {
      return;
    }



    try {


      const [
        current,
        availablePlans,
        paymentHistory,
      ] = await Promise.all([

        getCurrentSubscription(token),

        getPlans(),

        getPayments(token),

      ]);



      setSubscription(current);

      setPlans(availablePlans);

      setPayments(paymentHistory);



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    } finally {


      setLoading(false);


    }

  }







  useEffect(() => {


    loadData();


    window.addEventListener(
      "focus",
      loadData,
    );


    return () => {

      window.removeEventListener(
        "focus",
        loadData,
      );

    };


  }, [token]);








  async function handleUpgrade(
    planId: string,
  ) {


    if (!token) {
      return;
    }



    try {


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


    }


  }



  async function handleCancel() {


    if (!token) {
        return;
    }



    try {

      const updated =
        await cancelSubscription(token);  

      setSubscription(updated);

    } catch(error) {


        setError(
        getErrorMessage(error),
        );


    }

    }







  if (loading) {


    return (
      <p className="p-8">
        Loading subscription...
      </p>
    );


  }







  return (

    <main className="min-h-screen p-8">


      <div className="max-w-6xl mx-auto">



        <h1 className="text-3xl font-bold">

          Subscription Management

        </h1>






        {
          error && (

            <p className="mt-4">

              {error}

            </p>

          )
        }







        <section className="mt-8">


          <h2 className="text-2xl font-bold mb-6">

            Subscription Plans

          </h2>





          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-3
              gap-6
            "
          >



            {
              plans.map(
                (plan) => {


                  const isCurrent =
                    subscription?.plan.id === plan.id;



                  const feature =
                    plan.features[0];



                  return (

                    <div
                      key={plan.id}
                      className="
                        border
                        rounded
                        p-6
                        space-y-4
                      "
                    >


                      {
                        isCurrent && (

                          <span
                            className="
                              text-sm
                              font-bold
                            "
                          >

                            CURRENT PLAN

                          </span>

                        )
                      }




                      <h3 className="text-2xl font-bold">

                        {plan.name}

                      </h3>





                      <p>

                        {plan.description}

                      </p>





                      <p className="text-xl font-bold">

                        {
                        formatCurrency(
                            plan.price,
                            plan.currency,
                        )
                        }

                        /
                        {
                        plan.billing_interval
                        }

                      </p>








                      {
                        feature && (

                          <div className="space-y-2">


                            <p>

                              Jobs:

                              {" "}

                              {
                                feature.job_limit === -1
                                ? "Unlimited"
                                : feature.job_limit
                              }

                            </p>




                            <p>

                              Featured Jobs:

                              {" "}

                              {
                                feature.featured_jobs
                                ? "Enabled"
                                : "Disabled"
                              }

                            </p>




                            <p>

                              Analytics:

                              {" "}

                              {
                                feature.analytics
                                ? "Enabled"
                                : "Disabled"
                              }

                            </p>


                          </div>

                        )
                      }








                      {
                        isCurrent ? (

                          <button
                            disabled
                            className="
                              border
                              px-4
                              py-2
                              rounded
                              opacity-50
                            "
                          >

                            Current Plan

                          </button>


                        ) : (

                          <button
                            onClick={() =>
                              handleUpgrade(
                                plan.id,
                              )
                            }
                            className="
                              border
                              px-4
                              py-2
                              rounded
                            "
                          >

                            Upgrade

                          </button>

                        )
                      }



                    </div>

                  );


                }
              )
            }



          </div>


        </section>









        {
          subscription && (

            <section
              className="
                mt-10
                border
                rounded
                p-6
              "
            >


              <h2 className="text-2xl font-bold">

                Billing Information

              </h2>




              <p className="mt-3">

                Status:
                {" "}
                {subscription.status}

              </p>




              <p>

                Started:

                {" "}

                {
                  new Date(
                    subscription.started_at,
                  ).toLocaleDateString()
                }

              </p>





              {
                subscription.expires_at && (

                  <p>

                    Renewal:

                    {" "}

                    {
                      new Date(
                        subscription.expires_at,
                      ).toLocaleDateString()
                    }

                  </p>

                )
              }



            </section>

          )

        }





        <section
          className="
            mt-8
            border
            rounded
            p-6
          "
        >


          <h2 className="text-2xl font-bold">

            Actions

          </h2>




          {
            subscription?.cancel_at_period_end ? (

              <p className="mt-4">

                Cancellation scheduled.

                Your plan remains active until:

                {" "}

                {
                  subscription.expires_at &&
                  new Date(
                    subscription.expires_at,
                  ).toLocaleDateString()
                }

              </p>


            ) : (

              <button
                onClick={handleCancel}
                className="
                  mt-4
                  border
                  px-4
                  py-2
                  rounded
                "
              >

                Cancel Subscription

              </button>

            )
          }



        </section>

        <section
          className="
          mt-8
          border
          rounded
          p-6
          "
          >

          <h2 className="text-2xl font-bold">
          Billing History
          </h2>


          {
          payments.length === 0 ? (

          <p className="mt-4">
          No payments found.
          </p>

          )

          :

          (

          <div className="mt-4 space-y-4">


          {
          payments.map(
          (payment)=>(
          <div
          key={payment.id}
          className="
          border
          rounded
          p-4
          "
          >

          <p>
            Amount:
            {" "}
            {
              formatCurrency(
                payment.amount,
                payment.currency,
              )
            }
          </p>


          <p>
          Provider:
          {
          payment.provider
          }
          </p>


          <p>
          Status:
          {
          payment.status
          }
          </p>


          <p>
          Date:
          {
          new Date(
          payment.created_at
          )
          .toLocaleDateString()
          }
          </p>


          </div>
          )
          )
          }


          </div>

          )

          }


          </section>





      </div>


    </main>

  );

}