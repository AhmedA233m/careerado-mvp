import type {
  EmployerDashboard,
} from "./types";


import {
  apiRequest,
} from "../../services/api";





export async function getEmployerDashboard(
  token: string,
): Promise<EmployerDashboard> {


  return apiRequest<EmployerDashboard>(
    "/employer/dashboard",
    {
      token,
    },
  );

}