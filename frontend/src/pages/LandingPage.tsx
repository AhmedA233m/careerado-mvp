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


import PageContainer from "../components/layout/PageContainer";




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
  steps:string[];
}) {


  return (

    <div
      className="
        flex
        flex-col
        gap-3
        sm:flex-row
        sm:items-center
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
                flex-1
                flex
                items-center
                gap-3
              "
            >

              <div
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  px-4
                  py-3
                  shadow-sm
                  flex
                  items-center
                  gap-3
                "
              >

                <span
                  className="
                    h-7
                    w-7
                    rounded-full
                    bg-blue-100
                    text-blue-700
                    flex
                    items-center
                    justify-center
                    text-sm
                    font-bold
                  "
                >
                  {index + 1}
                </span>


                <span
                  className="
                    text-sm
                    font-medium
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
                      sm:block
                      text-blue-500
                      h-4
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
        p-4
        shadow-xl
      "
    >

      <div
        className="
          grid
          md:grid-cols-4
          gap-3
        "
      >


        <div
          className="
            rounded-xl
            bg-gray-50
            p-4
            flex
            gap-3
          "
        >

          <Search
            className="
              text-blue-600
              h-5
            "
          />

          <div>

            <p className="text-xs text-gray-500">
              Job title
            </p>

            <p className="font-medium">
              Software Engineer
            </p>

          </div>

        </div>




        <div
          className="
            rounded-xl
            bg-gray-50
            p-4
            flex
            gap-3
          "
        >

          <MapPin
            className="
              text-blue-600
              h-5
            "
          />

          <div>

            <p className="text-xs text-gray-500">
              Location
            </p>

            <p className="font-medium">
              Remote
            </p>

          </div>

        </div>





        <div
          className="
            rounded-xl
            bg-gray-50
            p-4
            flex
            gap-3
          "
        >

          <BriefcaseBusiness
            className="
              text-blue-600
              h-5
            "
          />

          <div>

            <p className="text-xs text-gray-500">
              Employment
            </p>

            <p className="font-medium">
              Full-time
            </p>

          </div>

        </div>





        <Link
          to="/jobs"
          className="
            rounded-xl
            bg-blue-600
            text-white
            font-semibold
            flex
            items-center
            justify-center
            gap-2
            hover:bg-blue-700
          "
        >

          Search

          <ArrowRight
            className="h-4"
          />

        </Link>



      </div>


    </div>

  );

}








export default function LandingPage() {


  return (


    <PageContainer
      className="bg-white"
    >


      <main
        className="
          space-y-24
        "
      >



        {/* HERO */}


        <section
          className="
            rounded-3xl
            bg-slate-50
            px-6
            py-20
            text-center
          "
        >


          <div
            className="
              max-w-4xl
              mx-auto
            "
          >


            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-blue-50
                border
                border-blue-200
                px-4
                py-2
                text-sm
                font-semibold
                text-blue-700
              "
            >

              <Sparkles
                className="h-4"
              />

              Career marketplace built for growth

            </div>





            <h1
              className="
                mt-8
                text-5xl
                font-bold
                tracking-tight
                sm:text-7xl
              "
            >

              Find opportunities.

              <br />

              <span
                className="text-blue-600"
              >
                Build careers.
              </span>

              <br />

              Grow teams.

            </h1>





            <p
              className="
                mt-6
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
              >

                <button
                  className="
                    rounded-xl
                    bg-blue-600
                    px-6
                    py-3
                    text-white
                    font-semibold
                    hover:bg-blue-700
                  "
                >

                  Find Jobs

                </button>


              </Link>




              <Link
                to="/register"
              >

                <button
                  className="
                    rounded-xl
                    border
                    px-6
                    py-3
                    font-semibold
                    hover:bg-gray-50
                  "
                >

                  Create Account

                </button>


              </Link>


            </div>



          </div>





          <div className="mt-16">

            <SearchPreview />

          </div>



        </section>






        {/* USERS */}


        <section>

          <div
            className="
              grid
              md:grid-cols-2
              gap-6
            "
          >


            <div
              className="
                rounded-2xl
                bg-blue-50
                p-8
              "
            >

              <Users
                className="
                  text-blue-600
                  h-10
                "
              />

              <h2
                className="
                  mt-5
                  text-3xl
                  font-bold
                "
              >
                Candidates
              </h2>


              <p className="mt-4 text-gray-600">
                Build profiles, showcase skills,
                and discover opportunities.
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
                  text-blue-400
                  h-10
                "
              />

              <h2
                className="
                  mt-5
                  text-3xl
                  font-bold
                "
              >
                Employers
              </h2>


              <p className="mt-4 text-gray-300">
                Create jobs, review applicants,
                and grow your team.
              </p>


            </div>



          </div>


        </section>





        {/* HOW IT WORKS */}


        <section
          className="
            bg-slate-50
            rounded-3xl
            p-8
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



          <div className="mt-10 space-y-8">


            <StepRow
              steps={candidateSteps}
            />


            <StepRow
              steps={employerSteps}
            />


          </div>


        </section>







        {/* CTA */}


        <section
          className="
            rounded-3xl
            bg-blue-600
            p-10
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


          <p className="mt-4 text-blue-100">

            Find opportunities or start hiring today.

          </p>



          <Link
            to="/pricing"
            className="
              inline-flex
              mt-6
              rounded-xl
              bg-white
              px-6
              py-3
              text-blue-600
              font-semibold
            "
          >

            View Employer Plans

          </Link>



        </section>




      </main>


    </PageContainer>


  );


}