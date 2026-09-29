import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Clock3,
  CheckCircle2,
  XCircle,
  Search,
  ChevronRight,
  BriefcaseBusiness,
} from "lucide-react";

import { useAuth } from "../features/auth/AuthContext";
import { getMyApplications } from "../features/applications/api";
import type { Application } from "../features/applications/types";

import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import LoadingState from "../components/ui/LoadingState";
import EmptyState from "../components/ui/EmptyState";
import PageContainer from "../components/layout/PageContainer";
import Button from "../components/ui/Button";

function formatStatus(status: string) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export default function CandidateDashboard() {
  const { user, token } = useAuth();

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadApplications() {
      if (!token) {
        return;
      }

      try {
        const data = await getMyApplications(token);
        setApplications(data);
      } catch {
        setError("Unable to load applications.");
      } finally {
        setLoading(false);
      }
    }

    loadApplications();
  }, [token]);

  const reviewing = applications.filter((application) => application.status === "reviewing").length;
  const accepted = applications.filter((application) => application.status === "accepted").length;
  const rejected = applications.filter((application) => application.status === "rejected").length;

  if (loading) {
    return (
      <PageContainer>
        <LoadingState />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto space-y-8">

        {/* HEADER */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {/* <p className="text-sm font-semibold text-primary">Candidate Dashboard</p> */}

            <h1 className="mt-2 text-4xl font-bold tracking-tight text-ink">
              Good morning, {user?.name}
            </h1>

            <p className="mt-3 max-w-xl text-muted">
              Track your applications, discover opportunities, and keep your
              career journey moving.
            </p>
          </div>

          <Link to="/jobs">
            <Button>
              <Search className="h-4 w-4" />
              Browse Jobs
            </Button>
          </Link>
        </section>

        {/* PROFILE COMPLETION */}
        <Card className="bg-primary border-primary text-white">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white/70">Profile strength</p>

              <h2 className="mt-2 text-2xl font-bold">Complete your profile</h2>

              <p className="mt-2 max-w-xl text-sm text-white/70">
                Add your skills, experience and resume to improve your chances.
              </p>
            </div>

            <Link to="/candidate/profile">
              <Button
                variant="outline"
                className="bg-white text-primary border-white hover:bg-primary-light"
              >
                Update Profile
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>

        {/* ERROR */}
        {error && (
          <div className="rounded-xl border border-danger-bg bg-danger-bg p-4 text-danger">
            {error}
          </div>
        )}

        {/* STATS */}
        <section>
          <h2 className="mb-4 text-xl font-bold text-ink">Application Overview</h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Applications",
                value: applications.length,
                icon: FileText,
                style: "bg-primary-light text-primary",
              },
              {
                label: "Reviewing",
                value: reviewing,
                icon: Clock3,
                style: "bg-warning-bg text-warning",
              },
              {
                label: "Accepted",
                value: accepted,
                icon: CheckCircle2,
                style: "bg-success-bg text-success",
              },
              {
                label: "Rejected",
                value: rejected,
                icon: XCircle,
                style: "bg-danger-bg text-danger",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Card key={item.label} className="shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.style}`}>
                      <Icon className="h-5 w-5" />
                    </span>

                    <span className="text-3xl font-bold text-ink">{item.value}</span>
                  </div>

                  <p className="mt-4 text-sm text-muted">{item.label}</p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* APPLICATIONS */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-ink">Recent Applications</h2>

            <Link to="/candidate/applications" className="text-sm font-semibold text-primary">
              View all
            </Link>
          </div>

          {applications.length === 0 ? (
            <EmptyState
              title="No applications yet"
              description="Start applying for jobs to track your progress."
            />
          ) : (
            <div className="space-y-4">
              {applications.slice(0, 5).map((application) => (
                <Link key={application.id} to="/candidate/applications">
                  <Card className="hover:shadow-md transition">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                          <BriefcaseBusiness className="h-5 w-5" />
                        </div>

                        <div>
                          <h3 className="font-bold text-ink">{application.job_title}</h3>
                          <p className="text-sm text-muted">{application.company_name}</p>
                        </div>
                      </div>

                      <Badge>{formatStatus(application.status)}</Badge>
                    </div>

                    <p className="mt-4 text-sm text-muted">
                      Applied: {new Date(application.created_at).toLocaleDateString()}
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* JOB CTA */}
        <Card className="bg-ink text-white">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Your next role is waiting.</h2>
              <p className="mt-2 text-white/70">Explore jobs matching your skills.</p>
            </div>

            <Link to="/jobs">
              <Button>
                <Search className="h-4 w-4" />
                Find Jobs
              </Button>
            </Link>
          </div>
        </Card>

      </div>
    </PageContainer>
  );
}