import type {
  ButtonHTMLAttributes,
} from "react";


interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {

  children: React.ReactNode;

  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "danger"
    | "ghost";

  loading?: boolean;

}



export default function Button({

  children,

  variant = "primary",

  loading = false,

  disabled,

  className = "",

  ...props

}: ButtonProps) {



  const variants = {


    primary:
    `
      bg-blue-600
      text-white
      shadow-sm

      hover:bg-blue-700

      focus:ring-blue-200
    `,



    secondary:
    `
      bg-blue-50
      text-blue-700

      hover:bg-blue-100

      focus:ring-blue-200
    `,



    outline:
    `
      border
      border-gray-300

      bg-white

      text-gray-700

      hover:bg-gray-50

      focus:ring-gray-200
    `,



    danger:
    `
      bg-red-600

      text-white

      hover:bg-red-700

      focus:ring-red-200
    `,



    ghost:
    `
      text-gray-700

      hover:bg-gray-100

      focus:ring-gray-200
    `,


  };





  return (


    <button


      disabled={
        disabled ||
        loading
      }



      className={`

        inline-flex

        items-center

        justify-center

        gap-2



        rounded-xl



        px-5

        py-2.5



        text-sm

        font-semibold



        transition-all

        duration-200



        outline-none



        focus:ring-2



        disabled:opacity-50

        disabled:pointer-events-none



        ${variants[variant]}



        ${className}

      `}



      {...props}


    >




      {
        loading && (


          <span

            className="

              h-4

              w-4

              animate-spin

              rounded-full

              border-2

              border-current

              border-t-transparent

            "

          />


        )
      }





      {children}



    </button>


  );

}