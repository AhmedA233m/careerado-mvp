import {
  useNavigate,
} from "react-router-dom";


export default function SubscriptionCancel() {


  const navigate = useNavigate();



  return (

    <main
      className="
        min-h-screen
        p-8
        flex
        items-center
        justify-center
      "
    >

      <div
        className="
          border
          rounded
          p-8
          max-w-md
          text-center
          space-y-6
        "
      >

        <h1
          className="
            text-3xl
            font-bold
          "
        >
          Checkout Cancelled
        </h1>


        <p>
          Your subscription checkout was cancelled.
          No payment has been processed.
        </p>


        <div
          className="
            flex
            gap-4
            justify-center
          "
        >

          <button
            className="
              border
              px-4
              py-2
              rounded
            "
            onClick={() =>
              navigate(
                "/pricing",
              )
            }
          >
            Back to Plans
          </button>



          <button
            className="
              border
              px-4
              py-2
              rounded
            "
            onClick={() =>
              navigate(
                "/employer/dashboard",
              )
            }
          >
            Dashboard
          </button>

        </div>


      </div>


    </main>

  );

}