import type {
  Job,
} from "./types";

import {
  apiRequest,
} from "../../services/api";


export async function getJobs(
  params?: {
    keyword?: string;
    location?: string;
    employment_type?: string;
  },
): Promise<Job[]> {

  const query =
    new URLSearchParams();


  if (params?.keyword) {
    query.set(
      "keyword",
      params.keyword,
    );
  }


  if (params?.location) {
    query.set(
      "location",
      params.location,
    );
  }


  if (params?.employment_type) {
    query.set(
      "employment_type",
      params.employment_type,
    );
  }


  const endpoint =
    query.toString()
      ? `/jobs?${query.toString()}`
      : "/jobs";


  return apiRequest<Job[]>(
    endpoint,
  );
}

export async function getJobById(
  id: string,
): Promise<Job> {

  return apiRequest<Job>(
    `/jobs/${id}`,
  );
}