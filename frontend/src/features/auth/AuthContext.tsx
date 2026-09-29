import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  getCurrentUser,
  login as loginRequest,
  register as registerRequest,
  googleLogin as googleLoginRequest,
} from "./api";

import type {
  LoginPayload,
  RegisterPayload,
  User,
} from "./types";

import {
  getToken,
  removeToken,
  setToken,
} from "../../utils/storage";


interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;

  login: (
    payload: LoginPayload,
  ) => Promise<User>;

  googleLogin: (
    token: string,
    role: string,
  ) => Promise<User>;

  register: (
    payload: RegisterPayload,
  ) => Promise<void>;

  logout: () => void;
}


const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);


interface Props {
  children: ReactNode;
}


export function AuthProvider({
  children,
}: Props) {

  const [user, setUser] =
    useState<User | null>(null);


  const [token, setTokenState] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(true);
    

  useEffect(() => {

    const existingToken =
        getToken();


    if (!existingToken) {

        setLoading(false);

        return;

    }


    setTokenState(existingToken);


    getCurrentUser(existingToken)
        .then((currentUser) => {

        setUser(currentUser);

        })
        .catch(() => {

        removeToken();

        setTokenState(null);

        setUser(null);

        })
        .finally(() => {

        setLoading(false);

        });


    }, []);




  async function login(
    payload: LoginPayload,
  ): Promise<User> {


    const response =
      await loginRequest(payload);



    setToken(
      response.access_token,
    );


    setTokenState(
      response.access_token,
    );



    const currentUser =
      await getCurrentUser(
        response.access_token,
      );



    setUser(currentUser);



    return currentUser;
  }




  async function register(
    payload: RegisterPayload,
  ): Promise<void> {


    await registerRequest(
      payload,
    );


    await login({
      email: payload.email,
      password: payload.password,
    });

  }





async function googleLogin(
    token: string,
    role: string,
  ): Promise<User> {


    const response =
      await googleLoginRequest(
        token,
        role,
      );


    setToken(
      response.access_token,
    );


    setTokenState(
      response.access_token,
    );


    const currentUser =
      await getCurrentUser(
        response.access_token,
      );


    setUser(
      currentUser,
    );


    return currentUser;
  }





  function logout(): void {

    removeToken();

    setTokenState(null);

    setUser(null);

  }





  return (
    <AuthContext.Provider
      value={{
          user,
          token,
          isAuthenticated: !!user,
          login,
          googleLogin,
          register,
          logout,
          loading,
      }}
    >

      {children}

    </AuthContext.Provider>
  );

}





export function useAuth() {

  const context =
    useContext(AuthContext);



  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider",
    );

  }



  return context;

}