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


import PageContainer from "../components/layout/PageContainer";

import Card from "../components/ui/Card";

import Button from "../components/ui/Button";

import LoadingState from "../components/ui/LoadingState";

import EmptyState from "../components/ui/EmptyState";

import Toast from "../components/ui/Toast";

import ConfirmModal from "../components/ui/ConfirmModal";







export default function SubscriptionDashboard() {


  const {
    token,
  } = useAuth();




  const [
    subscription,
    setSubscription,
  ] = useState<CurrentSubscription | null>(
    null,
  );




  const [
    plans,
    setPlans,
  ] = useState<SubscriptionPlan[]>([]);




  const [
    payments,
    setPayments,
  ] = useState<Payment[]>([]);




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




  const [
    showCancelConfirm,
    setShowCancelConfirm,
  ] = useState(false);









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



      setSubscription(
        current,
      );


      setPlans(
        availablePlans,
      );


      setPayments(
        paymentHistory,
      );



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
    planId:string,
  ) {


    if (!token) {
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









  async function handleCancel() {


    if (!token) {
      return;
    }



    try {


      const updated =
        await cancelSubscription(
          token,
        );



      setSubscription(
        updated,
      );



      setShowCancelConfirm(
        false,
      );



    } catch(error) {


      setError(
        getErrorMessage(error),
      );


    }


  }









  if (loading) {


    return (

      <PageContainer>


        <LoadingState

          message="Loading subscription..."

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


        <section
          className="
            flex
            flex-col
            gap-4
            bg-white
            border
            rounded-2xl
            shadow-sm
            p-8
          "
        >


          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                items-center
                justify-center
                w-12
                h-12
                rounded-2xl
                bg-blue-600
                text-white
              "
            >

              💳

            </div>


            <div>

              <p
                className="
                  text-sm
                  font-semibold
                  text-blue-600
                "
              >

                Careerado for employers

              </p>


              <h1
                className="
                  text-4xl
                  font-bold
                "
              >

                Subscription Dashboard

              </h1>


            </div>


          </div>


          <p
            className="
              text-gray-600
            "
          >

            Manage your hiring plan, billing, and subscription settings.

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
          subscription ? (

            <Card>


              <div
                className="
                  space-y-5
                "
              >


                <h2
                  className="
                    text-2xl
                    font-bold
                  "
                >

                  Current Subscription

                </h2>



                <div
                  className="
                    grid
                    md:grid-cols-3
                    gap-5
                  "
                >



                  <div>

                    <p
                      className="
                        text-gray-500
                      "
                    >

                      Plan

                    </p>


                    <p
                      className="
                        font-bold
                        text-lg
                      "
                    >

                      {
                        subscription.plan.name
                      }

                    </p>


                  </div>





                  <div>

                    <p
                      className="
                        text-gray-500
                      "
                    >

                      Status

                    </p>


                    <p
                      className="
                        font-bold
                        text-lg
                      "
                    >

                      {
                        subscription.status
                      }

                    </p>


                  </div>





                  <div>

                    <p
                      className="
                        text-gray-500
                      "
                    >

                      Renewal

                    </p>


                    <p
                      className="
                        font-bold
                        text-lg
                      "
                    >

                      {
                        subscription.expires_at

                        ?

                        new Date(
                          subscription.expires_at,
                        )
                        .toLocaleDateString()

                        :

                        "Active"
                      }

                    </p>


                  </div>



                </div>


              </div>


            </Card>


          )

          :

          (

            <EmptyState

              title="No active subscription"

              description="
                Choose a plan below to unlock employer features.
              "

            />

          )

        }









        <section>


          <h2
            className="
              text-2xl
              font-bold
              mb-5
            "
          >

            Available Plans

          </h2>





          <div
            className="
              grid
              md:grid-cols-3
              gap-6
            "
          >



            {
              plans.map(
                plan => {


                  const current =
                    subscription?.plan.id === plan.id;



                  return (

                    <Card

                      key={
                        plan.id
                      }

                      className="
                        hover:shadow-lg
                        transition
                      "

                    >


                      <div
                        className="
                          flex
                          flex-col
                          h-full
                          space-y-5
                        "
                      >



                        {
                          current && (

                            <span
                              className="
                                text-xs
                                font-bold
                                bg-blue-50
                                text-blue-600
                                px-3
                                py-1
                                rounded-full
                                w-fit
                              "
                            >

                              CURRENT PLAN

                            </span>

                          )
                        }






                        <h3
                          className="
                            text-2xl
                            font-bold
                          "
                        >

                          {plan.name}

                        </h3>





                        <p
                          className="
                            text-gray-600
                          "
                        >

                          {plan.description}

                        </p>





                        <div>


                          <p
                            className="
                              text-3xl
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
                              text-gray-500
                            "
                          >

                            per {plan.billing_interval}

                          </p>


                        </div>







                        <div
                          className="
                            space-y-3
                            flex-1
                          "
                        >

                          {
                            plan.features.map(
                              (
                                feature,
                                index,
                              ) => (


                                <p

                                  key={
                                    index
                                  }

                                  className="
                                    text-sm
                                  "

                                >

                                  ✓{" "}

                                  {
                                    feature.job_limit === -1

                                    ?

                                    "Unlimited active jobs"

                                    :

                                    `${feature.job_limit} active jobs`

                                  }


                                  {
                                    feature.featured_jobs
                                    &&
                                    " • Featured jobs"
                                  }


                                  {
                                    feature.analytics
                                    &&
                                    " • Analytics"
                                  }


                                </p>


                              )
                            )
                          }


                        </div>






                        <Button


                          disabled={
                            current ||
                            processingPlan === plan.id
                          }


                          variant={
                            current
                            ?
                            "outline"
                            :
                            "primary"
                          }


                          onClick={() =>
                            handleUpgrade(
                              plan.id,
                            )
                          }


                        >

                          {
                            current

                            ?

                            "Current Plan"

                            :

                            processingPlan === plan.id

                            ?

                            "Processing..."

                            :

                            "Upgrade"

                          }


                        </Button>



                      </div>



                    </Card>


                  );


                }
              )
            }



          </div>


        </section>









        {
          subscription && (


            <Card>


              <h2
                className="
                  text-2xl
                  font-bold
                "
              >

                Subscription Actions

              </h2>




              {
                subscription.cancel_at_period_end

                ?

                <p
                  className="
                    mt-4
                    text-gray-600
                  "
                >

                  Cancellation scheduled. Your plan remains active until the end of your billing period.

                </p>

                :

                <Button

                  variant="outline"

                  className="
                    mt-5
                  "

                  onClick={() =>
                    setShowCancelConfirm(
                      true,
                    )
                  }

                >

                  Cancel Subscription

                </Button>

              }



            </Card>


          )
        }








        <Card>


          <h2
            className="
              text-2xl
              font-bold
            "
          >

            Billing History

          </h2>




          {
            payments.length === 0

            ?

            <p
              className="
                mt-4
                text-gray-600
              "
            >

              No payments found.

            </p>

            :

            <div
              className="
                mt-5
                space-y-4
              "
            >

              {
                payments.map(
                  payment => (

                    <div

                      key={
                        payment.id
                      }

                      className="
                        border
                        rounded-xl
                        p-5
                        bg-gray-50
                      "

                    >


                      <p>

                        Amount:

                        {" "}

                        <strong>

                          {
                            formatCurrency(
                              payment.amount,
                              payment.currency,
                            )
                          }

                        </strong>


                      </p>



                      <p>

                        Provider:

                        {" "}

                        {
                          payment.provider
                        }

                      </p>



                      <p>

                        Status:

                        {" "}

                        {
                          payment.status
                        }

                      </p>



                      <p>

                        Date:

                        {" "}

                        {
                          new Date(
                            payment.created_at,
                          )
                          .toLocaleDateString()
                        }

                      </p>


                    </div>

                  )
                )
              }


            </div>

          }


        </Card>





      </div>







      {
        showCancelConfirm && (

          <ConfirmModal

            title="Cancel Subscription?"

            message="
              Your plan will remain active until the end of your billing period.
            "

            onCancel={() =>
              setShowCancelConfirm(false)
            }

            onConfirm={
              handleCancel
            }

          />

        )
      }







    </PageContainer>


  );


}