import type {
  HTMLAttributes,
} from "react";



interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement> {

  children: React.ReactNode;

  variant?:
    | "default"
    | "success"
    | "warning"
    | "danger"
    | "outline";

}





export default function Badge({

  children,

  variant = "default",

  className = "",

  ...props

}: BadgeProps) {



  const variants = {


    default:
    `
      bg-blue-50

      text-blue-700

      border-blue-100
    `,



    success:
    `
      bg-green-50

      text-green-700

      border-green-100
    `,



    warning:
    `
      bg-amber-50

      text-amber-700

      border-amber-100
    `,



    danger:
    `
      bg-red-50

      text-red-700

      border-red-100
    `,



    outline:
    `
      bg-white

      text-gray-700

      border-gray-300
    `,


  };





  return (


    <span


      className={`

        inline-flex

        items-center


        rounded-full


        border


        px-3

        py-1



        text-xs


        font-semibold



        transition-colors



        ${variants[variant]}



        ${className}


      `}



      {...props}


    >


      {children}


    </span>


  );

}