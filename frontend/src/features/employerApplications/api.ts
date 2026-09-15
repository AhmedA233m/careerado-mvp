import type {
  EmployerApplication,
} from "./types";


import {
  apiRequest,
} from "../../services/api";





export async function getEmployerApplications(
  token: string,
): Promise<EmployerApplication[]> {


  return apiRequest<EmployerApplication[]>(
    "/employer/applications",
    {
      token,
    },
  );

}








export async function getEmployerApplicationById(
  token: string,
  id: string,
): Promise<EmployerApplication> {


  return apiRequest<EmployerApplication>(
    `/employer/applications/${id}`,
    {
      token,
    },
  );

}








export async function updateApplicationStatus(
  token: string,
  id: string,
  status: string,
): Promise<EmployerApplication> {


  return apiRequest<EmployerApplication>(
    `/employer/applications/${id}/status`,
    {
      method: "PATCH",

      token,

      body: {
        status,
      },

    },
  );

}