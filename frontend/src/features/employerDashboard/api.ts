import type {
  EmployerDashboard,
} from "./types";



const API_URL =
  "http://localhost:8000";




export async function getEmployerDashboard(
  token: string,
): Promise<EmployerDashboard> {


  const response =
    await fetch(
      `${API_URL}/employer/dashboard`,
      {
        method: "GET",

        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    );



  if (!response.ok) {

    throw new Error(
      "Failed to fetch employer dashboard",
    );

  }



  return response.json();

}