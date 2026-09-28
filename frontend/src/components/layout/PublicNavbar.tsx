import {
  Link,
} from "react-router-dom";



export default function PublicNavbar() {


  return (


    <nav

      className="
        sticky
        top-0
        z-50

        w-full

        border-b
        border-gray-200

        bg-white/90

        backdrop-blur

      "

    >



      <div

        className="

          max-w-7xl

          mx-auto


          px-4
          sm:px-6
          lg:px-8


          py-4


          flex

          items-center

          justify-between


        "

      >




        {/* Brand */}


        <Link

          to="/"

          className="
            flex
            items-center
            gap-3
          "

        >


          <span

            className="
              flex
              items-center
              justify-center

              h-9
              w-9

              rounded-xl

              bg-blue-600

              text-white

              text-lg

              font-black

            "

          >

            C

          </span>



          <span

            className="
              text-2xl
              font-bold
              tracking-tight
              text-gray-900
            "

          >

            Careerado

          </span>


        </Link>








        {/* Navigation */}



        <div

          className="

            hidden

            md:flex

            items-center

            gap-2

          "

        >




          <Link

            to="/jobs"

            className="

              px-4
              py-2


              rounded-lg


              text-sm


              font-medium


              text-gray-600


              hover:text-blue-600


              hover:bg-blue-50


              transition


            "

          >

            Find Jobs

          </Link>





          <Link

            to="/pricing"

            className="


              px-4
              py-2


              rounded-lg


              text-sm


              font-medium


              text-gray-600


              hover:text-blue-600


              hover:bg-blue-50


              transition


            "

          >

            For Employers

          </Link>




        </div>








        {/* Actions */}



        <div

          className="

            flex

            items-center

            gap-3

          "

        >




          <Link

            to="/login"


            className="

              hidden

              sm:inline-flex


              px-4

              py-2


              rounded-lg


              text-sm


              font-medium


              text-gray-700


              hover:bg-gray-100


              transition


            "

          >

            Login

          </Link>








          <Link

            to="/register"


            className="


              px-5


              py-2.5



              rounded-xl



              text-sm



              font-semibold



              bg-blue-600



              text-white



              hover:bg-blue-700



              transition



              shadow-sm


            "

          >

            Get Started

          </Link>




        </div>





      </div>



    </nav>


  );


}