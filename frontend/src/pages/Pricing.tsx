import {
  useEffect,
  useState,
} from "react";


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





export default function Pricing() {


  const {
    token,
  } = useAuth();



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
    planId: string,
  ) {


    if (!token) {

      setError(
        "You must be logged in",
      );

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









  if (loading) {


    return (
      <p>
        Loading plans...
      </p>
    );


  }







  return (


    <main
      className="
        min-h-screen
        p-8
      "
    >


      <h1
        className="
          text-4xl
          font-bold
          mb-8
        "
      >
        Subscription Plans
      </h1>





      {
        error && (

          <p>
            {error}
          </p>

        )
      }






      <div
        className="
          grid
          md:grid-cols-3
          gap-6
        "
      >


        {
          plans.map(
            (plan) => (


              <div
                key={plan.id}
                className="
                  border
                  rounded
                  p-6
                  space-y-4
                "
              >


                <h2
                  className="
                    text-2xl
                    font-bold
                  "
                >
                  {plan.name}
                </h2>




                <p>
                  {plan.description}
                </p>




                <p
                  className="
                    text-xl
                    font-bold
                  "
                >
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
                  plan.features.map(
                    (
                      feature,
                      index,
                    ) => (

                      <div
                        key={index}
                      >

                        <p>
                          Active jobs:
                          {" "}
                          {
                            feature.job_limit === -1
                              ? "Unlimited"
                              : feature.job_limit
                          }
                        </p>


                        <p>
                          Featured jobs:
                          {" "}
                          {
                            feature.featured_jobs
                              ? "Yes"
                              : "No"
                          }
                        </p>



                        <p>
                          Analytics:
                          {" "}
                          {
                            feature.analytics
                              ? "Yes"
                              : "No"
                          }
                        </p>


                      </div>

                    )
                  )
                }





                <button
                  onClick={() =>
                    handleCheckout(
                      plan.id,
                    )
                  }
                  className="
                    border
                    px-4
                    py-2
                  "
                >
                  Choose Plan
                </button>



              </div>


            )
          )
        }


      </div>


    </main>


  );


}