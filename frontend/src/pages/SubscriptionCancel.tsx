import {
  useNavigate,
} from "react-router-dom";


import {
  CircleX,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";


import PageContainer from "../components/layout/PageContainer";

import Card from "../components/ui/Card";

import Button from "../components/ui/Button";








export default function SubscriptionCancel() {


  const navigate =
    useNavigate();






  return (


    <PageContainer>


      <div
        className="
          min-h-[70vh]
          flex
          items-center
          justify-center
          px-4
        "
      >




        <Card
          className="
            w-full
            max-w-lg
            p-6
            sm:p-10
          "
        >




          <div
            className="
              flex
              flex-col
              items-center
              text-center
              space-y-6
            "
          >





            <div
              className="
                flex
                size-16
                items-center
                justify-center
                rounded-full
                bg-red-100
                text-red-600
              "
            >

              <CircleX
                className="
                  size-9
                "
                strokeWidth={1.8}
              />

            </div>







            <div>


              <h1
                className="
                  text-3xl
                  font-semibold
                  tracking-tight
                "
              >

                Checkout Cancelled

              </h1>




              <p
                className="
                  mt-3
                  max-w-md
                  text-sm
                  leading-6
                  text-gray-500
                  sm:text-base
                "
              >

                Your subscription checkout was cancelled.
                No payment has been processed.

              </p>


            </div>







          </div>









          <div
            className="
              mt-8
              rounded-xl
              border
              bg-gray-50
              p-5
            "
          >



            <h2
              className="
                text-sm
                font-semibold
              "
            >

              What you can do next:

            </h2>






            <div
              className="
                mt-4
                space-y-3
              "
            >



              <div
                className="
                  flex
                  items-start
                  gap-3
                  text-sm
                  text-gray-600
                "
              >

                <CheckCircle2
                  className="
                    mt-0.5
                    size-4
                    shrink-0
                    text-blue-600
                  "
                />


                <span>

                  Review available subscription plans

                </span>


              </div>







              <div
                className="
                  flex
                  items-start
                  gap-3
                  text-sm
                  text-gray-600
                "
              >

                <CheckCircle2
                  className="
                    mt-0.5
                    size-4
                    shrink-0
                    text-blue-600
                  "
                />


                <span>

                  Continue managing your account

                </span>


              </div>





            </div>




          </div>









          <div
            className="
              mt-8
              flex
              flex-col
              gap-3
            "
          >




            <Button

              onClick={() =>
                navigate(
                  "/pricing",
                )
              }

              className="
                h-12
                rounded-xl
              "

            >

              View Plans

            </Button>








            <Button

              variant="outline"

              className="
                h-12
                rounded-xl
              "

              onClick={() =>
                navigate(
                  "/employer/dashboard",
                )
              }

            >

              <ArrowLeft
                className="
                  size-4
                "
              />

              Return to Dashboard


            </Button>





          </div>






        </Card>





      </div>



    </PageContainer>


  );

}