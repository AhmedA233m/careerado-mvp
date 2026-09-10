interface Props {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}


export default function ConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
}: Props) {

  return (

    <div className="fixed inset-0 flex items-center justify-center bg-black/50">


      <div className="bg-white rounded p-6 max-w-md">


        <h2 className="text-xl font-bold">
          {title}
        </h2>


        <p className="mt-3">
          {message}
        </p>


        <div className="mt-6 flex gap-3">


          <button
            className="border px-4 py-2 rounded"
            onClick={onCancel}
          >
            Cancel
          </button>


          <button
            className="border px-4 py-2 rounded"
            onClick={onConfirm}
          >
            Confirm
          </button>


        </div>


      </div>


    </div>

  );

}