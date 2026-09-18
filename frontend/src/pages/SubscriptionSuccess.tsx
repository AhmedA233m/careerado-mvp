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



export default function SubscriptionSuccess() {


  const {
    token,
  } = useAuth();


  const navigate = useNavigate();


  const [
    subscription,
    setSubscription,
  ] = useState<any>(null);



  useEffect(() => {


    async function load() {

      if (!token) {
        return;
      }


      const data =
        await getCurrentSubscription(
          token,
        );


      setSubscription(data);

    }


    load();


  }, [token]);





  return (

    <main
      className="
        min-h-screen
        p-8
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
        subscription ? (

          <div className="mt-6">

            <p>
              Your subscription is active.
            </p>


            <button
              className="
                border
                px-4
                py-2
                mt-4
              "
              onClick={() =>
                navigate(
                  "/employer/dashboard"
                )
              }
            >
              Go to Dashboard
            </button>


          </div>


        ) : (

          <p className="mt-6">
            Waiting for subscription confirmation...
          </p>

        )
      }


    </main>

  );

}