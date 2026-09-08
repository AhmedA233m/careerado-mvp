export type UserRole =
  | "candidate"
  | "employer";


export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}


export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}


export interface LoginPayload {
  email: string;
  password: string;
}


export interface TokenResponse {
  access_token: string;
  token_type: string;
}