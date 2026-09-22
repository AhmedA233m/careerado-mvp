import {
  useEffect,
  useState,
} from "react";


import {
  useNavigate,
} from "react-router-dom";


import {
  getCurrentSubscription,
} from "../features/subscriptions/api";


import {
  useAuth,
} from "../features/auth/AuthContext";


import type {
  CurrentSubscription,
} from "../features/subscriptions/types";






export default function SubscriptionSuccess() {


  const {
    token,
  } = useAuth();



  const navigate = useNavigate();




  const [
    subscription,
    setSubscription,
  ] = useState<CurrentSubscription | null>(null);



  const [
    checking,
    setChecking,
  ] = useState(true);





  useEffect(() => {


    if (!token) {

      setChecking(false);

      return;

    }

    const authToken = token;



    let attempts = 0;

    let active = true;





    async function checkSubscription() {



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





        attempts++;



        if (attempts >= 10) {


          setChecking(false);


          return;

        }




        setTimeout(
          checkSubscription,
          2000,
        );




      } catch(error) {


        console.error(
          "Subscription confirmation error:",
          error,
        );



        attempts++;



        if (attempts >= 10) {


          setChecking(false);


          return;

        }




        setTimeout(
          checkSubscription,
          2000,
        );


      }


    }




    checkSubscription();




    return () => {


      active = false;


    };



  }, [token]);









  return (


    <main
      className="
        min-h-screen
        p-8
      "
    >



      <div
        className="
          max-w-xl
          mx-auto
        "
      >



        <h1
          className="
            text-3xl
            font-bold
          "
        >

          Payment Successful

        </h1>







        {
          checking && (


            <p
              className="
                mt-6
              "
            >

              Confirming your subscription...

            </p>


          )
        }









        {
          subscription && (



            <div
              className="
                mt-6
                space-y-3
              "
            >



              <p>

                Your subscription is active.

              </p>




              <p>


                Current Plan:

                {" "}


                <strong>

                  {
                    subscription.plan.name
                  }

                </strong>


              </p>





              <p>


                Status:

                {" "}


                {
                  subscription.status
                }


              </p>





              {
                subscription.expires_at && (

                  <p>

                    Renewal Date:

                    {" "}


                    {
                      new Date(
                        subscription.expires_at,
                      )
                      .toLocaleDateString()
                    }


                  </p>

                )
              }





              <button

                className="
                  border
                  px-4
                  py-2
                  mt-4
                  rounded
                "

                onClick={() =>
                  navigate(
                    "/subscription",
                  )
                }

              >

                Manage Subscription

              </button>



            </div>



          )
        }









        {
          !checking &&
          !subscription && (



            <div
              className="
                mt-6
                space-y-4
              "
            >



              <p>

                Payment received, but subscription confirmation is taking longer than expected.

              </p>




              <button

                className="
                  border
                  px-4
                  py-2
                  rounded
                "


                onClick={() =>
                  navigate(
                    "/subscription",
                  )
                }


              >

                Continue

              </button>



            </div>



          )
        }





      </div>



    </main>


  );


}