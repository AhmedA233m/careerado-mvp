import { apiRequest } from "../../services/api";

import type {
  Company,
  CompanyPayload,
} from "./types";


export function getCompany(token: string) {
  return apiRequest<Company>(
    "/employer/company",
    {
      token,
    }
  );
}


export function createCompany(
  token: string,
  payload: CompanyPayload,
) {
  return apiRequest<Company>(
    "/employer/company",
    {
      method: "POST",
      token,
      body: payload,
    }
  );
}


export function updateCompany(
  token: string,
  payload: CompanyPayload,
) {
  return apiRequest<Company>(
    "/employer/company",
    {
      method: "PUT",
      token,
      body: payload,
    }
  );
}