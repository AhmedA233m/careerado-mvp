import {
  Inbox,
} from "lucide-react";



interface EmptyStateProps {

  title: string;

  description?: string;

  icon?: React.ReactNode;

  action?: React.ReactNode;

  className?: string;

}





export default function EmptyState({

  title,

  description,

  icon,

  action,

  className = "",

}: EmptyStateProps) {



  return (


    <div


      className={`

        flex

        flex-col

        items-center

        justify-center



        text-center



        rounded-2xl



        border

        border-dashed

        border-gray-200



        bg-gray-50



        px-6

        py-14



        ${className}


      `}


    >





      <div


        className="


          mb-5


          flex

          items-center

          justify-center



          h-14

          w-14



          rounded-full



          bg-blue-50



          text-blue-600


        "


      >




        {

          icon ??

          (

            <Inbox

              className="

                h-6

                w-6

              "

            />

          )

        }



      </div>








      <h3


        className="


          text-lg

          font-semibold

          text-gray-900


        "


      >


        {title}


      </h3>








      {

        description && (



          <p


            className="


              mt-2



              max-w-sm



              text-sm



              leading-relaxed



              text-gray-500



            "


          >



            {description}



          </p>



        )

      }








      {


        action && (



          <div


            className="

              mt-6

            "


          >



            {action}



          </div>



        )

      }





    </div>


  );

}