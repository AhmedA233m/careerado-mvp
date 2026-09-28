import {
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";


import {
  Link,
} from "react-router-dom";





const candidateSteps = [
  "Create profile",
  "Find jobs",
  "Apply",
  "Track applications",
];


const employerSteps = [
  "Create company",
  "Post jobs",
  "Review candidates",
  "Manage hiring",
];





function StepRow({
  steps,
}: {
  steps: string[];
}) {


  return (

    <div
      className="
        flex
        flex-col
        gap-3
        sm:flex-row
        sm:items-center
        sm:gap-2
      "
    >


      {
        steps.map(
          (
            step,
            index,
          ) => (

            <div
              key={step}
              className="
                flex
                min-w-0
                flex-1
                items-center
                gap-3
              "
            >


              <div
                className="
                  flex
                  min-w-0
                  flex-1
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  px-3
                  py-3
                  shadow-sm
                "
              >

                <span
                  className="
                    grid
                    size-7
                    shrink-0
                    place-items-center
                    rounded-full
                    bg-blue-100
                    text-xs
                    font-bold
                    text-blue-700
                  "
                >

                  {index + 1}

                </span>


                <span
                  className="
                    truncate
                    text-sm
                    font-medium
                    text-gray-900
                  "
                >

                  {step}

                </span>


              </div>



              {
                index < steps.length - 1 && (

                  <ArrowRight
                    className="
                      hidden
                      size-4
                      text-blue-500
                      sm:block
                    "
                  />

                )
              }



            </div>

          )
        )
      }


    </div>

  );

}









function SearchPreview() {


  return (

    <div
      className="
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-3
        shadow-xl
      "
    >


      <div
        className="
          flex
          flex-col
          gap-2
          md:flex-row
          md:items-center
        "
      >



        <div
          className="
            flex
            flex-1
            items-center
            gap-3
            rounded-xl
            bg-gray-50
            px-4
            py-3
          "
        >

          <Search
            className="
              size-4
              text-blue-600
            "
          />


          <div>

            <p
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-wide
                text-gray-500
              "
            >
              Job title
            </p>


            <p
              className="
                text-sm
                font-medium
              "
            >
              Product Designer
            </p>


          </div>


        </div>







        <div
          className="
            flex
            flex-1
            items-center
            gap-3
            rounded-xl
            bg-gray-50
            px-4
            py-3
          "
        >

          <MapPin
            className="
              size-4
              text-blue-600
            "
          />


          <div>

            <p
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-wide
                text-gray-500
              "
            >
              Location
            </p>


            <p
              className="
                text-sm
                font-medium
              "
            >
              Remote
            </p>


          </div>


        </div>






        <div
          className="
            flex
            flex-1
            items-center
            gap-3
            rounded-xl
            bg-gray-50
            px-4
            py-3
          "
        >

          <BriefcaseBusiness
            className="
              size-4
              text-blue-600
            "
          />


          <div>

            <p
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-wide
                text-gray-500
              "
            >
              Employment
            </p>


            <p
              className="
                text-sm
                font-medium
              "
            >
              Full-time
            </p>


          </div>


        </div>






        <Link
          to="/jobs"
          className="
            inline-flex
            min-h-12
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-blue-600
            px-5
            text-sm
            font-semibold
            text-white
            transition
            hover:bg-blue-700
          "
        >

          Search

          <ArrowRight
            className="size-4"
          />

        </Link>




      </div>


    </div>

  );

}









export default function CareeradoLanding() {


  return (


    <main
      className="
        min-h-screen
        bg-white
        text-gray-900
      "
    >





      <section
        className="
          relative
          overflow-hidden
          border-b
          border-gray-100
          bg-slate-50
          px-4
          pb-20
          pt-12
          sm:px-6
          lg:px-8
        "
      >



        <div
          className="
            mx-auto
            max-w-7xl
          "
        >





          <div
            className="
              mx-auto
              max-w-4xl
              pt-16
              text-center
            "
          >


            <div
              className="
                mx-auto
                mb-6
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-blue-200
                bg-blue-50
                px-3
                py-1.5
                text-xs
                font-semibold
                text-blue-700
              "
            >

              <Sparkles
                className="size-4"
              />

              The career marketplace built for growth

            </div>





            <h1
              className="
                text-5xl
                font-bold
                leading-tight
                tracking-tight
                sm:text-7xl
              "
            >

              Find opportunities.

              <br />

              <span
                className="
                  text-blue-600
                "
              >
                Build careers.
              </span>

              <br />

              Grow teams.

            </h1>





            <p
              className="
                mx-auto
                mt-6
                max-w-2xl
                text-lg
                text-gray-600
              "
            >

              Careerado connects talented candidates
              with companies searching for their next
              great hire.

            </p>





            <div
              className="
                mt-8
                flex
                justify-center
                gap-4
                flex-wrap
              "
            >


              <Link
                to="/jobs"
                className="
                  rounded-xl
                  bg-blue-600
                  px-6
                  py-3
                  font-semibold
                  text-white
                  hover:bg-blue-700
                "
              >

                Find Jobs

              </Link>





              <Link
                to="/register"
                className="
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-6
                  py-3
                  font-semibold
                  hover:bg-gray-50
                "
              >

                Create Account

              </Link>


            </div>


          </div>






          <div
            className="
              mx-auto
              mt-16
              max-w-5xl
            "
          >

            <SearchPreview />


          </div>



        </div>



      </section>









      <section
        className="
          px-4
          py-20
          sm:px-6
          lg:px-8
        "
      >

        <div
          className="
            mx-auto
            max-w-7xl
          "
        >


          <div
            className="
              grid
              gap-6
              lg:grid-cols-2
            "
          >





            <div
              className="
                rounded-2xl
                border
                bg-blue-50
                p-8
              "
            >

              <Users
                className="
                  mb-6
                  size-10
                  text-blue-600
                "
              />


              <p
                className="
                  text-sm
                  font-bold
                  uppercase
                  text-blue-700
                "
              >
                Candidates
              </p>


              <h2
                className="
                  mt-3
                  text-3xl
                  font-bold
                "
              >

                Build your professional profile.

              </h2>


              <p
                className="
                  mt-4
                  text-gray-600
                "
              >

                Showcase your skills, experience,
                education, and connect with opportunities.

              </p>


            </div>







            <div
              className="
                rounded-2xl
                bg-gray-900
                p-8
                text-white
              "
            >

              <Target
                className="
                  mb-6
                  size-10
                  text-blue-400
                "
              />


              <p
                className="
                  text-sm
                  font-bold
                  uppercase
                  text-blue-300
                "
              >
                Employers
              </p>


              <h2
                className="
                  mt-3
                  text-3xl
                  font-bold
                "
              >

                Build your hiring pipeline.

              </h2>


              <p
                className="
                  mt-4
                  text-gray-300
                "
              >

                Create company profiles, publish jobs,
                and manage candidates efficiently.

              </p>


            </div>





          </div>


        </div>


      </section>








      <section
        className="
          bg-slate-50
          px-4
          py-20
          sm:px-6
          lg:px-8
        "
      >


        <div
          className="
            mx-auto
            max-w-7xl
          "
        >


          <h2
            className="
              text-4xl
              font-bold
            "
          >
            How Careerado works
          </h2>


          <div
            className="
              mt-10
              space-y-10
            "
          >

            <StepRow
              steps={candidateSteps}
            />


            <StepRow
              steps={employerSteps}
            />


          </div>


        </div>


      </section>







      <section
        className="
          px-4
          py-20
          sm:px-6
          lg:px-8
        "
      >


        <div
          className="
            mx-auto
            max-w-7xl
            rounded-3xl
            bg-blue-600
            px-8
            py-12
            text-white
          "
        >


          <h2
            className="
              text-4xl
              font-bold
            "
          >

            Ready to get started?

          </h2>


          <p
            className="
              mt-4
              text-blue-100
            "
          >

            Explore opportunities or start hiring today.

          </p>


          <Link
            to="/pricing"
            className="
              mt-6
              inline-flex
              rounded-xl
              bg-white
              px-5
              py-3
              font-semibold
              text-blue-600
            "
          >

            View Employer Plans

          </Link>


        </div>


      </section>





    </main>


  );

}