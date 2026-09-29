import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";

import LoginForm from "../features/auth/components/LoginForm";

export default function Login() {
  const location = useLocation();

  return (
    <main className="min-h-screen bg-white text-ink">
      <div className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">

        {/* LEFT PANEL */}
        <section className="relative hidden overflow-hidden bg-primary px-8 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-14">
          <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-white/10 blur-3xl" />

          <div>
            <Link to="/" className="text-xl font-bold">
              <span className="text-accent-dark">Career<span className="text-ink">ado</span></span>
            </Link>
          </div>

          <div className="max-w-md">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Welcome back
            </p>

            <h1 className="mt-4 text-5xl font-bold leading-tight">
              <span className="font-extrabold">Continue <span className="text-accent-dark">Building</span> your <span className="text-accent-dark">Career</span> journey.</span>
            </h1>

            <p className="mt-6 text-white/70 leading-7">
              Discover opportunities, manage applications, and connect with
              companies looking for talent.
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-white/20">
                  <Check className="size-4" />
                </span>
                Professional career profile
              </div>

              <div className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-white/20">
                  <Check className="size-4" />
                </span>
                Better job opportunities
              </div>
            </div>
          </div>

          <p className="text-sm text-white/70">Find your next move.</p>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex min-h-screen flex-col px-5 py-7 sm:px-8">
          <div className="flex justify-between lg:justify-end">
            <Link to="/" className="font-bold lg:hidden">
              Careerado
            </Link>

            <Link
              to="/"
              className="flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink transition"
            >
              <ArrowLeft className="size-4" />
              Back home
            </Link>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <div className="mb-8">
              {/* <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <BriefcaseBusiness className="size-6" />
              </div> */}

              <h2 className="text-4xl font-bold text-ink">Welcome back</h2>

              <p className="mt-4 text-muted">
                Sign in to continue your Careerado journey.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
              <LoginForm />
            </div>

            <p className="mt-6 text-center text-sm text-muted">
              New to Careerado?{" "}
              <Link
                to="/register"
                state={location.state}
                className="font-semibold text-primary hover:text-primary-dark"
              >
                Create an account
              </Link>
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}