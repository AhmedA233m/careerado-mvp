import {
  useState,
  type FormEvent,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../AuthContext";

import {
  getErrorMessage,
} from "../../../utils/error";

import Button from "../../../components/ui/Button";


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
      
      setError(
        getErrorMessage(err),
      );

    } finally {
      setLoading(false);
    }
  }


  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >


      <div>

        <label
          className="
            block
            font-medium
            mb-2
          "
        >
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

          placeholder="you@example.com"

          className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            focus:outline-none
            focus:ring-2
            focus:ring-red-500
          "

        />

      </div>




      <div>

        <label
          className="
            block
            font-medium
            mb-2
          "
        >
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

          placeholder="Enter your password"

          className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            focus:outline-none
            focus:ring-2
            focus:ring-red-500
          "

        />

      </div>





      {
        error && (

          <p
            className="
              text-red-600
              text-sm
            "
          >
            {error}
          </p>

        )
      }






      <Button
        type="submit"
        disabled={loading}
        className="w-full"
      >

        {
          loading
            ? "Logging in..."
            : "Login"
        }

      </Button>



    </form>

  );
}