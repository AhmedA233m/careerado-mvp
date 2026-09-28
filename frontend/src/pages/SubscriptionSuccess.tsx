import {
  useEffect,
  useState,
} from "react";


import {
  useNavigate,
} from "react-router-dom";


import {
  AlertTriangle,
  ArrowRight,
  Check,
  CreditCard,
  LoaderCircle,
} from "lucide-react";


import {
  getCurrentSubscription,
} from "../features/subscriptions/api";


import {
  useAuth,
} from "../features/auth/AuthContext";


import type {
  CurrentSubscription,
} from "../features/subscriptions/types";


import PageContainer from "../components/layout/PageContainer";








export default function SubscriptionSuccess() {


  const {
    token,
  } = useAuth();



  const navigate =
    useNavigate();





  const [
    subscription,
    setSubscription,
  ] = useState<CurrentSubscription | null>(
    null,
  );




  const [
    checking,
    setChecking,
  ] = useState(true);




  const [
    attempts,
    setAttempts,
  ] = useState(0);




  const [
    error,
    setError,
  ] = useState("");







  useEffect(() => {


    if (!token) {

      setChecking(false);

      return;

    }



    const authToken = token;


    let active = true;

    let retryCount = 0;




    async function confirmSubscription() {


      if (!active) {
        return;
      }



      try {


        const data =
          await getCurrentSubscription(
            authToken,
          );



        if (data) {


          setSubscription(
            data,
          );


          setChecking(false);


          return;

        }




        retryCount++;



        setAttempts(
          retryCount,
        );



        if (retryCount >= 10) {


          setChecking(false);


          return;

        }



        setTimeout(
          confirmSubscription,
          2000,
        );


      } catch(error) {


        setError(
          "Unable to confirm subscription status. Please check your dashboard.",
        );


        setChecking(false);


      }


    }




    confirmSubscription();




    return () => {

      active = false;

    };



  }, [token]);








  const delayed =
    !checking &&
    !subscription &&
    !error;








  return (


    <PageContainer>


      <div
        className="
          max-w-3xl
          mx-auto
          space-y-6
          py-10
        "
      >





        <header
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
              size-10
              rounded-xl
              bg-blue-600
              text-white
              font-bold
            "
          >

            C

          </div>



          <div>

            <p
              className="
                font-semibold
              "
            >

              Careerado

            </p>


            <p
              className="
                text-xs
                text-gray-500
              "
            >

              Employer billing

            </p>


          </div>


        </header>








        <section
          className="
            bg-white
            border
            rounded-2xl
            shadow-sm
            px-6
            py-10
            text-center
          "
        >





          {
            checking && (


              <div
                className="
                  flex
                  flex-col
                  items-center
                "
              >


                <div
                  className="
                    flex
                    items-center
                    justify-center
                    size-16
                    rounded-full
                    bg-blue-50
                    text-blue-600
                  "
                >

                  <LoaderCircle
                    className="
                      size-8
                      animate-spin
                    "
                  />

                </div>



                <h1
                  className="
                    mt-7
                    text-3xl
                    font-semibold
                  "
                >

                  Confirming your subscription...

                </h1>



                <p
                  className="
                    mt-3
                    text-sm
                    text-gray-500
                  "
                >

                  Attempt {attempts}/10

                </p>



                <div
                  className="
                    mt-6
                    h-2
                    w-full
                    max-w-xs
                    rounded-full
                    bg-gray-100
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
                      width:
                        `${Math.min(
                          (attempts / 10) * 100,
                          100,
                        )}%`,
                    }}
                  />


                </div>


              </div>

            )

          }







          {
            !checking &&
            error && (


              <div
                className="
                  flex
                  flex-col
                  items-center
                "
              >


                <div
                  className="
                    size-16
                    flex
                    items-center
                    justify-center
                    rounded-full
                    bg-red-100
                    text-red-600
                  "
                >

                  <AlertTriangle
                    className="
                      size-8
                    "
                  />

                </div>



                <h1
                  className="
                    mt-7
                    text-2xl
                    font-semibold
                  "
                >

                  We couldn't confirm your subscription

                </h1>



                <p
                  className="
                    mt-3
                    text-gray-500
                  "
                >

                  {error}

                </p>


              </div>


            )

          }








          {
            !checking &&
            !error &&
            !delayed &&
            subscription && (


              <div
                className="
                  flex
                  flex-col
                  items-center
                "
              >


                <div
                  className="
                    size-16
                    flex
                    items-center
                    justify-center
                    rounded-full
                    bg-green-100
                    text-green-600
                  "
                >

                  <Check
                    className="
                      size-8
                    "
                  />

                </div>



                <h1
                  className="
                    mt-7
                    text-3xl
                    font-semibold
                  "
                >

                  Payment Successful

                </h1>



                <p
                  className="
                    mt-3
                    text-gray-500
                  "
                >

                  Thank you for upgrading your Careerado account.

                </p>


              </div>


            )

          }







          {
            delayed && (


              <div
                className="
                  flex
                  flex-col
                  items-center
                "
              >


                <div
                  className="
                    size-16
                    flex
                    items-center
                    justify-center
                    rounded-full
                    bg-yellow-100
                    text-yellow-600
                  "
                >

                  <LoaderCircle
                    className="
                      size-8
                    "
                  />

                </div>



                <h1
                  className="
                    mt-7
                    text-2xl
                    font-semibold
                  "
                >

                  Confirmation Delayed

                </h1>



                <p
                  className="
                    mt-3
                    text-gray-500
                  "
                >

                  Your payment was received, but subscription activation is taking longer than expected.

                </p>



                <button

                  onClick={() =>
                    navigate(
                      "/subscription",
                    )
                  }

                  className="
                    mt-6
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-blue-600
                    px-5
                    py-3
                    text-white
                    font-semibold
                    hover:bg-blue-700
                  "

                >

                  Continue

                  <ArrowRight
                    className="
                      size-4
                    "
                  />

                </button>


              </div>


            )

          }




        </section>









        {
          subscription && (


            <section
              className="
                bg-white
                border
                rounded-2xl
                shadow-sm
                p-6
                sm:p-8
              "
            >


              <div
                className="
                  flex
                  justify-between
                  gap-4
                "
              >

                <div>

                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-wide
                      text-blue-600
                      font-semibold
                    "
                  >

                    Confirmation details

                  </p>


                  <h2
                    className="
                      mt-2
                      text-xl
                      font-semibold
                    "
                  >

                    Subscription Activated

                  </h2>


                </div>



                <span
                  className="
                    rounded-full
                    bg-green-50
                    px-3
                    py-1
                    text-sm
                    text-green-700
                    font-semibold
                  "
                >

                  {subscription.status}

                </span>


              </div>







              <div
                className="
                  mt-6
                  grid
                  gap-6
                  sm:grid-cols-3
                  border-t
                  pt-6
                "
              >


                <div>

                  <p
                    className="
                      text-sm
                      text-gray-500
                    "
                  >

                    Plan

                  </p>


                  <p
                    className="
                      mt-1
                      font-semibold
                    "
                  >

                    {subscription.plan.name}

                  </p>


                </div>





                <div>

                  <p
                    className="
                      text-sm
                      text-gray-500
                    "
                  >

                    Status

                  </p>


                  <p
                    className="
                      mt-1
                      font-semibold
                    "
                  >

                    {subscription.status}

                  </p>


                </div>





                <div>

                  <p
                    className="
                      text-sm
                      text-gray-500
                    "
                  >

                    Renewal Date

                  </p>


                  <p
                    className="
                      mt-1
                      font-semibold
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
                      "—"
                    }

                  </p>


                </div>


              </div>








              <div
                className="
                  mt-8
                  flex
                  flex-col
                  gap-3
                  sm:flex-row
                "
              >



                <button

                  onClick={() =>
                    navigate(
                      "/subscription",
                    )
                  }

                  className="
                    flex-1
                    inline-flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-blue-600
                    px-5
                    py-3
                    text-white
                    font-semibold
                    hover:bg-blue-700
                  "

                >

                  <CreditCard
                    className="
                      size-4
                    "
                  />

                  Manage Subscription


                </button>





                <button

                  onClick={() =>
                    navigate(
                      "/dashboard",
                    )
                  }

                  className="
                    flex-1
                    inline-flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    px-5
                    py-3
                    font-semibold
                    hover:bg-gray-50
                  "

                >

                  Go To Dashboard

                  <ArrowRight
                    className="
                      size-4
                    "
                  />

                </button>



              </div>



            </section>


          )
        }





      </div>


    </PageContainer>


  );

}