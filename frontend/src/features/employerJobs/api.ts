import {
  apiRequest,
} from "../../services/api";


import type {
  EmployerJob,
  EmployerJobPayload,
} from "./types";



export function createEmployerJob(
  token: string,
  payload: EmployerJobPayload,
) {

  return apiRequest<EmployerJob>(
    "/employer/jobs",
    {
      method: "POST",
      token,
      body: payload,
    },
  );

}



export function getEmployerJobs(
  token: string,
) {

  return apiRequest<EmployerJob[]>(
    "/employer/jobs",
    {
      token,
    },
  );

}



export function getEmployerJob(
  token: string,
  id: string,
) {

  return apiRequest<EmployerJob>(
    `/employer/jobs/${id}`,
    {
      token,
    },
  );

}



export function updateEmployerJob(
  token: string,
  id: string,
  payload: Partial<EmployerJobPayload>,
) {

  return apiRequest<EmployerJob>(
    `/employer/jobs/${id}`,
    {
      method: "PUT",
      token,
      body: payload,
    },
  );

}



export function publishEmployerJob(
  token: string,
  id: string,
) {

  return apiRequest<EmployerJob>(
    `/employer/jobs/${id}/publish`,
    {
      method: "PATCH",
      token,
    },
  );

}



export function closeEmployerJob(
  token: string,
  id: string,
) {

  return apiRequest<EmployerJob>(
    `/employer/jobs/${id}/close`,
    {
      method: "PATCH",
      token,
    },
  );

}