import type {
  EmployerApplication,
} from "./types";


const API_URL =
  import.meta.env.VITE_API_URL;



export async function getEmployerApplications(
  token: string,
): Promise<EmployerApplication[]> {


  const response =
    await fetch(
      `${API_URL}/employer/applications`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    );


  if (!response.ok) {

    throw new Error(
      "Failed to fetch applications",
    );

  }


  return response.json();

}






export async function getEmployerApplicationById(
  token: string,
  id: string,
): Promise<EmployerApplication> {


  const response =
    await fetch(
      `${API_URL}/employer/applications/${id}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    );


  if (!response.ok) {

    throw new Error(
      "Failed to fetch application",
    );

  }


  return response.json();

}






export async function updateApplicationStatus(
  token: string,
  id: string,
  status: string,
) {


  const response =
    await fetch(
      `${API_URL}/employer/applications/${id}/status`,
      {
        method: "PATCH",

        headers: {

          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },


        body: JSON.stringify({
          status,
        }),

      },
    );



  if (!response.ok) {

    throw new Error(
      "Failed to update status",
    );

  }


  return response.json();

}