import type { ReactNode } from "react";
import { BriefcaseBusiness, Check, FileText, MapPin, Search } from "lucide-react";
import { Link } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

/* ---------- content ---------- */

const heroPoints = [
  "One profile for every application",
  "Live status on each application",
  "Post and manage jobs in one place",
];

const sampleJobs = [
  { title: "Product Designer", company: "Northline Studio", location: "Dubai", type: "Full-time" },
  { title: "Data Analyst", company: "Bluewater Group", location: "Abu Dhabi", type: "Full-time" },
  { title: "Customer Success Lead", company: "Oasis Analytics", location: "Remote", type: "Contract" },
];

const candidateSteps = [
  { title: "Create profile", description: "Add your experience, education, skills and resume in one place." },
  { title: "Find jobs", description: "Browse open roles and read the details before you decide to apply." },
  { title: "Apply", description: "Send your profile with a cover letter in a few clicks." },
  { title: "Track applications", description: "See where each application stands, from submitted to accepted." },
];

const employerSteps = [
  { title: "Create company", description: "Set up a company profile so candidates know who you are." },
  { title: "Post jobs", description: "Publish roles and edit them whenever the details change." },
  { title: "Review candidates", description: "Read applicant profiles, skills and resumes." },
  { title: "Manage hiring", description: "Update each application's status and keep your pipeline moving." },
];

const sampleApplicants = [
  { name: "Layla Hassan", headline: "Product Designer", status: "Reviewing", variant: "warning" },
  { name: "Omar Rahman", headline: "UX Researcher", status: "Submitted", variant: "default" },
  { name: "Sara Ahmed", headline: "Design Lead", status: "Accepted", variant: "success" },
] as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

/* ---------- hero visual ---------- */

function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="space-y-3 rounded-3xl bg-primary-light p-4 sm:p-6">
        {sampleJobs.map((job, index) => (
          <div
            key={job.title}
            className={`flex items-center gap-4 rounded-2xl border bg-white p-4 ${
              index === 1 ? "border-primary shadow-lg ring-4 ring-primary/10" : "border-border"
            }`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface font-display text-sm font-semibold text-primary">
              {initials(job.company)}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-ink">{job.title}</p>
              <p className="mt-0.5 flex items-center gap-1.5 truncate text-sm text-muted">
                {job.company}
                <span className="text-border">|</span>
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {job.location}
              </p>
            </div>

            <Badge variant="outline" className="hidden shrink-0 sm:inline-flex">
              {job.type}
            </Badge>
          </div>
        ))}
      </div>

      <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 shadow-lg sm:-left-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success-bg text-success">
          <Check className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">Application submitted</p>
          <p className="text-xs text-muted">Product Designer</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- candidate feature cells ---------- */

function FeatureCell({
  title,
  description,
  className = "",
  children,
}: {
  title: string;
  description: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col rounded-2xl border border-border bg-white p-6 sm:p-8 ${className}`}>
      <h3 className="text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-muted">{description}</p>
      <div className="mt-6 flex-1">{children}</div>
    </div>
  );
}

function ProfileMock() {
  return (
    <div aria-hidden="true" className="rounded-xl bg-surface p-5">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display font-semibold text-white">
          LH
        </div>
        <div>
          <p className="font-semibold text-ink">Layla Hassan</p>
          <p className="text-sm text-muted">Product Designer, Dubai</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {["Figma", "User research", "Prototyping", "Design systems"].map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-primary-light px-3 py-1 text-sm font-medium text-primary"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-sm">
        <FileText className="h-4 w-4 text-primary" />
        <span className="font-medium text-ink">Resume uploaded</span>
        <Check className="ml-auto h-4 w-4 text-success" />
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-sm">
          <span className="font-medium text-ink">Profile completion</span>
          <span className="font-semibold text-primary">75%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white">
          <div className="h-2 w-3/4 rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function LandingPage() {
  return (
    <PageContainer>
      <div className="space-y-24 lg:space-y-32">

        {/* HERO */}
        <section className="grid items-center gap-14 pt-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-10">
          <div>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Find the right job.
              <br />
              Hire the right people.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-muted">
              Careerado connects candidates with employers. Build a profile,
              apply to open roles and track every application, or post jobs and
              manage your hiring from one dashboard.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/jobs">
                <Button variant="accent" className="px-6 py-3 text-base">
                  Find Jobs
                </Button>
              </Link>

              <Link to="/register">
                <Button variant="outline" className="px-6 py-3 text-base">
                  Create Account
                </Button>
              </Link>
            </div>

            <ul className="mt-10 space-y-3">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm font-medium text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success-bg text-success">
                    <Check className="h-3 w-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <HeroVisual />
        </section>

        {/* CANDIDATE FEATURES */}
        <section>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Everything you need to land the role
            </h2>
            <p className="mt-4 text-muted">
              Present yourself clearly, find roles that fit and always know where
              each application stands.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <FeatureCell
              className="lg:row-span-2"
              title="One profile, every application"
              description="Keep your experience, education, skills and resume together and reuse them each time you apply."
            >
              <ProfileMock />
            </FeatureCell>

            <FeatureCell
              title="Know where you stand"
              description="Every application shows its current status, so you never have to guess."
            >
              <div aria-hidden="true" className="flex flex-wrap gap-2">
                <Badge>Submitted</Badge>
                <Badge variant="warning">Reviewing</Badge>
                <Badge variant="success">Accepted</Badge>
                <Badge variant="danger">Rejected</Badge>
              </div>
            </FeatureCell>

            <FeatureCell
              title="Search the way you think"
              description="Look up roles, narrow them down and read the full details before you apply."
            >
              <ul className="space-y-3 text-sm font-medium text-ink">
                <li className="flex items-center gap-3">
                  <Search className="h-4 w-4 text-primary" />
                  Job title, skill or company
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-primary" />
                  City or remote
                </li>
                <li className="flex items-center gap-3">
                  <BriefcaseBusiness className="h-4 w-4 text-primary" />
                  Employment type
                </li>
              </ul>

              <Link
                to="/jobs"
                className="mt-6 inline-block text-sm font-semibold text-primary hover:underline"
              >
                Browse open jobs
              </Link>
            </FeatureCell>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            From profile to offer in four steps
          </h2>

          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {candidateSteps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-primary pt-5">
                <span className="font-display text-sm font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-lg font-semibold text-ink">{step.title}</p>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* EMPLOYERS */}
        <section className="rounded-3xl bg-primary px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                <span className="text-accent">Hiring, from one dashboard</span>
              </h2>

              <p className="mt-4 text-white/70">
                Post roles, review applicants and move each one forward without
                switching tools.
              </p>

              <ol className="mt-8 space-y-5">
                {employerSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{step.title}</p>
                      <p className="mt-0.5 text-sm text-white/70">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <Link to="/pricing" className="mt-9 inline-block">
                <Button variant="accent" className="px-6 py-3 text-base">
                  View Employer Plans
                </Button>
              </Link>
            </div>

            <div aria-hidden="true" className="rounded-2xl bg-white p-5 shadow-xl sm:p-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-semibold text-ink">Applicants</p>
                <Badge variant="outline">Product Designer</Badge>
              </div>

              <div className="mt-4 divide-y divide-border">
                {sampleApplicants.map((person) => (
                  <div key={person.name} className="flex items-center gap-4 py-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light font-display text-sm font-semibold text-primary">
                      {initials(person.name)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-ink">{person.name}</p>
                      <p className="truncate text-sm text-muted">{person.headline}</p>
                    </div>

                    <Badge variant={person.variant}>{person.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-primary-light px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Ready to get started?
          </h2>

          <p className="mx-auto mt-3 max-w-md text-muted">
            Find opportunities or start hiring today.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/jobs">
              <Button variant="accent" className="px-6 py-3 text-base">
                Find Jobs
              </Button>
            </Link>

            <Link to="/register">
              <Button variant="outline" className="px-6 py-3 text-base">
                Create Account
              </Button>
            </Link>
          </div>
        </section>

      </div>
    </PageContainer>
  );
}