import type {
  CandidateProfile,
  CandidateProfilePayload,
} from "./types";

import { apiRequest } from "../../services/api";


export async function getProfile(
  token: string,
): Promise<CandidateProfile> {
  return apiRequest<CandidateProfile>(
    "/candidate/profile",
    {
      token,
    },
  );
}


export async function createProfile(
  token: string,
  payload: CandidateProfilePayload,
): Promise<CandidateProfile> {
  return apiRequest<CandidateProfile>(
    "/candidate/profile",
    {
      method: "POST",
      token,
      body: payload,
    },
  );
}


export async function updateProfile(
  token: string,
  payload: CandidateProfilePayload,
): Promise<CandidateProfile> {
  return apiRequest<CandidateProfile>(
    "/candidate/profile",
    {
      method: "PUT",
      token,
      body: payload,
    },
  );
}