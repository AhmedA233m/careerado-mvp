import {
  useState,
  type FormEvent,
} from "react";

import { useAuth } from "../AuthContext";

import type {
  UserRole,
} from "../types";

import {
  useNavigate,
} from "react-router-dom";


export default function RegisterForm() {
  const { register } = useAuth();

  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [role, setRole] =
    useState<UserRole>("candidate");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  async function handleSubmit(
    event: FormEvent,
  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
    await register({
        name,
        email,
        password,
        role,
    });


    if (role === "candidate") {
        navigate("/candidate/dashboard");
    }


    if (role === "employer") {
        navigate("/employer/dashboard");
    }

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(
          "Registration failed",
        );
      }

    } finally {
      setLoading(false);
    }
  }


  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >

      <div>
        <label>
          Name
        </label>

        <input
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          required
          className="border p-2 w-full"
        />
      </div>


      <div>
        <label>
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
          className="border p-2 w-full"
        />
      </div>


      <div>
        <label>
          Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
          className="border p-2 w-full"
        />
      </div>


      <div>
        <label>
          Account Type
        </label>

        <select
          value={role}
          onChange={(e) =>
            setRole(
              e.target.value as UserRole
            )
          }
          className="border p-2 w-full"
        >
          <option value="candidate">
            Candidate
          </option>

          <option value="employer">
            Employer
          </option>

        </select>
      </div>


      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}


      <button
        type="submit"
        disabled={loading}
        className="border px-4 py-2"
      >
        {loading
          ? "Creating account..."
          : "Register"}
      </button>

    </form>
  );
}