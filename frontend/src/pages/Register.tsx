import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";

import RegisterForm from "../features/auth/components/RegisterForm";

export default function Register() {
  const location = useLocation();

  return (
    <main className="h-screen overflow-hidden bg-white text-ink">
      <div className="grid h-full lg:grid-cols-[0.9fr_1.1fr]">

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
              Start your journey
            </p>

            <h1 className="mt-4 text-5xl font-bold leading-tight">
              <span className="font-extrabold">Your next <span className="text-accent-dark">Career</span> move <span className="text-accent-dark">Starts</span> here.</span>
            </h1>

            <p className="mt-6 text-white/70 leading-7">
              Create your profile, discover opportunities, and connect with
              companies looking for talent.
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-white/20">
                  <Check className="size-4" />
                </span>
                Showcase your skills and experience
              </div>

              <div className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-white/20">
                  <Check className="size-4" />
                </span>
                Find opportunities matching your goals
              </div>
            </div>
          </div>

          <p className="text-sm text-white/70">Find your next move.</p>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex h-full flex-col px-5 py-5 sm:px-8">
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

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-6">
            <div className="mb-6">
              {/* <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <UserRound className="size-6" />
              </div> */}

              <h2 className="text-4xl font-bold text-ink">
                Create your Careerado account.
              </h2>

              <p className="mt-4 text-muted">
                Set up your profile and start building your career.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
              <RegisterForm />
            </div>

            <p className="mt-6 text-center text-sm text-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                state={location.state}
                className="font-semibold text-primary hover:text-primary-dark"
              >
                Login
              </Link>
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}