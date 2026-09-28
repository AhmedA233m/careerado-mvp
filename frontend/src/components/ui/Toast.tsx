import {
  CheckCircle2,
  XCircle,
  Info,
  X,
} from "lucide-react";


interface ToastProps {

  message: string;

  type?:
    | "success"
    | "error"
    | "info";

  onClose?: () => void;

}



export default function Toast({

  message,

  type = "info",

  onClose,

}: ToastProps) {



  const config = {


    success: {

      icon: CheckCircle2,

      container:
      `
        border-green-200
        bg-green-50
      `,

      iconColor:
      `
        text-green-600
      `,

    },



    error: {

      icon: XCircle,

      container:
      `
        border-red-200
        bg-red-50
      `,

      iconColor:
      `
        text-red-600
      `,

    },



    info: {

      icon: Info,

      container:
      `
        border-blue-200
        bg-blue-50
      `,

      iconColor:
      `
        text-blue-600
      `,

    },


  };





  const Icon =
    config[type].icon;





  return (


    <div


      role="status"


      className={`

        fixed

        top-6

        right-6


        z-50



        flex

        items-start

        gap-3



        w-full

        max-w-sm



        rounded-2xl



        border



        bg-white



        p-4



        shadow-xl



        animate-in

        fade-in

        slide-in-from-top-2



        ${config[type].container}


      `}


    >




      <Icon


        className={`

          mt-0.5

          h-5

          w-5

          shrink-0



          ${config[type].iconColor}


        `}


        aria-hidden="true"

      />





      <div

        className="

          flex-1

          text-sm

          font-medium

          text-gray-800

          leading-relaxed

        "

      >


        {message}


      </div>







      {

        onClose && (


          <button


            type="button"


            onClick={onClose}


            className="

              rounded-lg

              p-1


              text-gray-400


              transition


              hover:bg-gray-100

              hover:text-gray-700

            "


            aria-label="Close notification"


          >


            <X

              className="

                h-4

                w-4

              "

            />


          </button>


        )

      }



    </div>


  );

}