import {
  Navigate,
} from "react-router-dom";

import {
  useAuth,
} from "../AuthContext";

import type {
  UserRole,
} from "../types";


interface Props {
  children: React.ReactNode;
  role?: UserRole;
}


export default function ProtectedRoute({
  children,
  role,
}: Props) {

  const {
    user,
    isAuthenticated,
    loading,
  } = useAuth();

  
  if (loading) {
    return (
        <p>
        Loading...
        </p>
    );
    }

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }


  if (
    role &&
    user.role !== role
  ) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }


  return children;
}