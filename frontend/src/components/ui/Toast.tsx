interface Props {
  message: string;
  type?: "success" | "error";
}


export default function Toast({
  message,
  type = "success",
}: Props) {

  return (

    <div
      className={`fixed top-5 right-5 border px-4 py-3 rounded shadow ${
        type === "error"
          ? "border-red-500"
          : "border-green-500"
      }`}
    >

      {message}

    </div>

  );

}