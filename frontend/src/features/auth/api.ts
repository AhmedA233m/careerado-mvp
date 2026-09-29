import { apiRequest } from "../../services/api";

import type {
  LoginPayload,
  RegisterPayload,
  TokenResponse,
  User,
} from "./types";


export async function register(
  payload: RegisterPayload,
): Promise<User> {
  return apiRequest<User>(
    "/auth/register",
    {
      method: "POST",
      body: payload,
    },
  );
}


export async function login(
  payload: LoginPayload,
): Promise<TokenResponse> {
  return apiRequest<TokenResponse>(
    "/auth/login",
    {
      method: "POST",
      body: payload,
    },
  );
}


export async function googleLogin(
  token: string,
  role: string,
): Promise<TokenResponse> {

  return apiRequest<TokenResponse>(
    "/auth/google",
    {
      method: "POST",
      body: {
        token,
        role,
      },
    },
  );

}


export async function getCurrentUser(
  token: string,
): Promise<User> {
  return apiRequest<User>(
    "/auth/me",
    {
      token,
    },
  );
}