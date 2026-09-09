import type {
  Application,
  ApplicationPayload,
} from "./types";

import {
  apiRequest,
} from "../../services/api";


export async function applyToJob(
  token: string,
  jobId: string,
  payload: ApplicationPayload,
) {

  return apiRequest<Application>(
    `/jobs/${jobId}/apply`,
    {
      method: "POST",
      token,
      body: payload,
    },
  );

}



export async function getMyApplications(
  token: string,
): Promise<Application[]> {

  return apiRequest<Application[]>(
    "/candidate/applications",
    {
      token,
    },
  );

}