const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:8000";



type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string;
};



export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {


  const isFormData =
    options.body instanceof FormData;



  const response =
    await fetch(
      `${API_URL}${endpoint}`,
      {

        method:
          options.method || "GET",



        headers: {

          ...(isFormData
            ? {}
            : {
                "Content-Type":
                  "application/json",
              }),



          ...(options.token
            ? {
                Authorization:
                  `Bearer ${options.token}`,
              }
            : {}),

        },



        body:
          options.body
            ? isFormData
              ? (options.body as FormData)
              : JSON.stringify(
                  options.body,
                )
            : undefined,

      },
    );





  if (!response.ok) {


    let message =
      "Request failed";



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
        Array.isArray(
          error.detail,
        )
      ) {


        message =
          error.detail
            .map(
              (item: any) =>
                item.msg ||
                JSON.stringify(item),
            )
            .join(", ");


      }


    }

    catch {

      message =
        response.statusText;

    }



    throw new Error(
      message,
    );


  }





  return response.json();

}