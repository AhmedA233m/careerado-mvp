import type {
  Application,
} from "./types";


import {
  apiRequest,
} from "../../services/api";



export async function applyToJob(
  token: string,
  jobId: string,
  coverLetter: string,
  resume: File,
) {


  const formData =
    new FormData();


  formData.append(
    "cover_letter",
    coverLetter,
  );


  formData.append(
    "resume",
    resume,
  );



  return apiRequest<Application>(
    `/jobs/${jobId}/apply`,
    {
      method: "POST",
      token,
      body: formData,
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