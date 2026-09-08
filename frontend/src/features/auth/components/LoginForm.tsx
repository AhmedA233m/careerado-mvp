import {
  useState,
  type FormEvent,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../AuthContext";


export default function LoginForm() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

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
      const user = await login({
        email,
        password,
      });


      if (user.role === "candidate") {
        navigate(
          "/candidate/dashboard",
        );
      }


      if (user.role === "employer") {
        navigate(
          "/employer/dashboard",
        );
      }


    } catch (err) {

      if (err instanceof Error) {
        setError(err.message);

      } else {
        setError(
          "Login failed",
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
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value,
            )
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
            setPassword(
              e.target.value,
            )
          }
          required
          className="border p-2 w-full"
        />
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
        {
          loading
            ? "Logging in..."
            : "Login"
        }
      </button>


    </form>
  );
}