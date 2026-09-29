import {
  useState,
  type FormEvent,
} from "react";

import { useAuth } from "../AuthContext";

import type {
  UserRole,
} from "../types";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { AlertCircle, ChevronDown } from "lucide-react";

import {
  getErrorMessage,
} from "../../../utils/error";

import Button from "../../../components/ui/Button";


const labelClass = "block text-sm font-medium text-ink";

const inputClass =
  "mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-ink placeholder:text-muted/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light";


export default function RegisterForm() {
  const { register } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  // Set by JobDetails when a logged-out visitor clicks "Apply now".
  const from = (location.state as { from?: string } | null)?.from;

  const redirectTo =
    typeof from === "string" && from.startsWith("/") && !from.startsWith("//")
      ? from
      : null;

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


      if (role === "candidate" && redirectTo) {
        navigate(redirectTo, { replace: true });
        return;
      }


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



      <label className={labelClass}>

        Full Name

        <input

          value={name}

          onChange={(e) =>
            setName(
              e.target.value,
            )
          }

          required

          placeholder="Your name"

          className={inputClass}

        />

      </label>






      <label className={labelClass}>

        Email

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

          className={inputClass}

        />

      </label>






      <label className={labelClass}>

        Password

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

          className={inputClass}

        />

      </label>







      <label className={labelClass}>

        Account Type

        <div className="relative">

          <select

            value={role}

            onChange={(e) =>
              setRole(
                e.target.value as UserRole,
              )
            }

            className={`${inputClass} appearance-none pr-11`}

          >

            <option value="candidate">
              Candidate
            </option>


            <option value="employer">
              Employer
            </option>


          </select>


          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />

        </div>

      </label>






      {
        error && (

          <div
            role="alert"
            className="
              flex items-start gap-2.5
              rounded-xl border border-danger-bg bg-danger-bg
              px-4 py-3 text-sm text-danger
            "
          >

            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />

            <span>{error}</span>

          </div>

        )
      }







      <Button
        type="submit"
        disabled={loading}
        loading={loading}
        className="w-full py-3"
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