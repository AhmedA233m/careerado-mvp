import Button from "./Button";



interface Props {

  title: string;

  message: string;

  onConfirm: () => void;

  onCancel: () => void;

  confirmText?: string;

  cancelText?: string;

}





export default function ConfirmModal({

  title,

  message,

  onConfirm,

  onCancel,

  confirmText = "Confirm",

  cancelText = "Cancel",

}: Props) {



  return (


    <div


      className="

        fixed

        inset-0


        z-50



        flex

        items-center

        justify-center



        bg-black/30



        backdrop-blur-sm



        px-4

      "


      role="dialog"


      aria-modal="true"


    >





      <div


        className="


          w-full


          max-w-md



          rounded-2xl



          bg-white



          border

          border-gray-200



          shadow-2xl



          p-6



          space-y-6


        "


      >





        <div>


          <h2


            className="


              text-xl


              font-bold


              text-gray-900


            "


          >


            {title}


          </h2>






          <p


            className="


              mt-3


              text-sm


              leading-relaxed


              text-gray-600


            "


          >


            {message}


          </p>



        </div>







        <div


          className="


            flex


            justify-end



            gap-3


          "


        >






          <Button


            variant="outline"


            onClick={onCancel}


          >


            {cancelText}


          </Button>








          <Button


            variant="danger"


            onClick={onConfirm}


          >


            {confirmText}


          </Button>






        </div>





      </div>




    </div>


  );

}