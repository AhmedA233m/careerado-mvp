interface PageContainerProps {

  children: React.ReactNode;

  className?: string;

  size?:
    | "default"
    | "wide"
    | "narrow";

  fullWidth?: boolean;

}




export default function PageContainer({

  children,

  className = "",

  size = "default",

  fullWidth = false,

}: PageContainerProps) {



  const widthClass = {


    default:
      "max-w-7xl",


    wide:
      "max-w-[1400px]",


    narrow:
      "max-w-4xl",


  }[size];





  return (



    <main


      className={`

        min-h-screen


        bg-gray-50


        ${className}


      `}


    >






      <div


        className={`


          ${
            fullWidth
              ? "w-full"
              : widthClass
          }



          mx-auto



          px-4

          sm:px-6

          lg:px-8



          py-10


        `}


      >



        {children}



      </div>





    </main>



  );

}