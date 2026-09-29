import {
  useState,
  type FormEvent,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { AlertCircle } from "lucide-react";

import { useAuth } from "../AuthContext";

import {
  getErrorMessage,
} from "../../../utils/error";

import Button from "../../../components/ui/Button";


export default function LoginForm() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  // Set by JobDetails when a logged-out visitor clicks "Apply now".
  const from = (location.state as { from?: string } | null)?.from;

  const redirectTo =
    typeof from === "string" && from.startsWith("/") && !from.startsWith("//")
      ? from
      : null;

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


      if (user.role === "candidate" && redirectTo) {
        navigate(redirectTo, { replace: true });
        return;
      }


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


      <label className="block text-sm font-medium text-ink">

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

          className="
            mt-2 w-full rounded-xl
            border border-border bg-white
            px-4 py-3 text-ink
            placeholder:text-muted/60
            outline-none transition
            focus:border-primary focus:ring-2 focus:ring-primary-light
          "

        />

      </label>




      <label className="block text-sm font-medium text-ink">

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

          placeholder="Enter your password"

          className="
            mt-2 w-full rounded-xl
            border border-border bg-white
            px-4 py-3 text-ink
            placeholder:text-muted/60
            outline-none transition
            focus:border-primary focus:ring-2 focus:ring-primary-light
          "

        />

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
            ? "Logging in..."
            : "Login"
        }

      </Button>



    </form>

  );
}