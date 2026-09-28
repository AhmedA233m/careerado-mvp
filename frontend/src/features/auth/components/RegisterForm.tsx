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

import {
  getErrorMessage,
} from "../../../utils/error";

import Button from "../../../components/ui/Button";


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
          Full Name
        </label>


        <input

          value={name}

          onChange={(e) =>
            setName(
              e.target.value,
            )
          }

          required

          placeholder="Your name"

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

          placeholder="Create a password"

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
          Account Type
        </label>


        <select

          value={role}

          onChange={(e) =>
            setRole(
              e.target.value as UserRole,
            )
          }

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

        >

          <option value="candidate">
            Candidate
          </option>


          <option value="employer">
            Employer
          </option>


        </select>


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
            ? "Creating account..."
            : "Create Account"
        }

      </Button>



    </form>

  );
}