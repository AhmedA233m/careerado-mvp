import {
  Link,
} from "react-router-dom";

import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
} from "lucide-react";


import LoginForm from "../features/auth/components/LoginForm";

import Card from "../components/ui/Card";

import PageContainer from "../components/layout/PageContainer";





export default function Login() {


  return (


    <PageContainer
      className="bg-white"
    >


      <div
        className="
          min-h-[85vh]

          grid

          lg:grid-cols-2

          gap-10

          items-center

        "
      >





        {/* Brand Side */}



        <section
          className="
            hidden

            lg:flex

            flex-col

            justify-between

            min-h-[650px]

            rounded-3xl

            bg-blue-600

            text-white

            p-12

          "
        >



          <div>


            <Link
              to="/"
              className="
                flex
                items-center
                gap-2

                text-xl
                font-bold
              "
            >

              <span
                className="
                  grid
                  size-9
                  place-items-center

                  rounded-lg

                  bg-white

                  text-blue-600

                  font-black
                "
              >

                C

              </span>


              Careerado


            </Link>


          </div>








          <div
            className="
              max-w-md
            "
          >


            <p
              className="
                text-xs

                font-bold

                uppercase

                tracking-widest

                text-blue-100
              "
            >

              Welcome back

            </p>




            <h1
              className="
                mt-4

                text-5xl

                font-bold

                leading-tight

              "
            >

              Continue building your career journey.

            </h1>





            <p
              className="
                mt-6

                text-blue-100

                leading-relaxed
              "
            >

              Discover opportunities, manage applications,
              and connect with companies looking for talent.

            </p>






            <div
              className="
                mt-8

                space-y-4

                text-sm
              "
            >


              <div
                className="
                  flex

                  items-center

                  gap-3
                "
              >

                <span
                  className="
                    grid
                    size-7
                    place-items-center

                    rounded-full

                    bg-white/20
                  "
                >

                  <Check
                    className="
                      size-4
                    "
                  />

                </span>


                Professional career profile


              </div>






              <div
                className="
                  flex

                  items-center

                  gap-3
                "
              >

                <span
                  className="
                    grid
                    size-7
                    place-items-center

                    rounded-full

                    bg-white/20
                  "
                >

                  <Check
                    className="
                      size-4
                    "
                  />

                </span>


                Better job opportunities


              </div>



            </div>



          </div>






          <p
            className="
              text-sm

              text-blue-100
            "
          >

            Find your next move.

          </p>




        </section>












        {/* Login Section */}



        <section
          className="
            w-full

            max-w-md

            mx-auto
          "
        >




          <div
            className="
              mb-8
            "
          >



            <Link
              to="/"
              className="
                inline-flex

                items-center

                gap-2

                text-sm

                text-gray-500

                hover:text-gray-900
              "
            >

              <ArrowLeft
                className="
                  size-4
                "
              />

              Back home

            </Link>





            <div
              className="
                mt-6

                flex

                size-12

                items-center

                justify-center

                rounded-xl

                bg-blue-50

                text-blue-600
              "
            >

              <BriefcaseBusiness
                className="
                  size-6
                "
              />

            </div>





            <h1
              className="
                mt-5

                text-4xl

                font-bold

                tracking-tight

              "
            >

              Welcome back

            </h1>



            <p
              className="
                mt-3

                text-gray-600
              "
            >

              Sign in to continue your Careerado journey.

            </p>



          </div>








          <Card
            className="
              shadow-lg

              border-gray-100

              p-8

            "
          >

            <LoginForm />

          </Card>







          <p
            className="
              mt-6

              text-center

              text-sm

              text-gray-600
            "
          >

            New to Careerado?


            {" "}


            <Link
              to="/register"

              className="
                font-semibold

                text-blue-600

                hover:text-blue-700
              "
            >

              Create an account

            </Link>


          </p>





        </section>





      </div>


    </PageContainer>


  );


}