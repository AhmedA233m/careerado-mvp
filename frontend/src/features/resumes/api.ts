const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:8000";





export async function uploadResume(
  token: string,
  file: File,
) {


  const formData =
    new FormData();



  formData.append(
    "file",
    file,
  );




  const response =
    await fetch(
      `${API_URL}/candidate/profile/resume`,
      {
        method: "POST",

        headers: {
          Authorization:
            `Bearer ${token}`,
        },

        body: formData,

      },
    );





  if (!response.ok) {


    let message =
      "Resume upload failed";



    try {

      const error =
        await response.json();



      if (
        typeof error.detail === "string"
      ) {

        message =
          error.detail;

      }


      else if (
        Array.isArray(error.detail)
      ) {


        message =
          error.detail
            .map(
              (item: unknown) =>
                typeof item === "object" &&
                item !== null &&
                "msg" in item
                  ? String(
                      (item as { msg: unknown }).msg,
                    )
                  : "Invalid request",
            )
            .join(", ");

      }


    } catch {

      // Keep fallback message

    }




    throw new Error(
      message,
    );

  }




  return response.json();

}