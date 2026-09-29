import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  ChevronRight,
  Clock3,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { getJobs } from "../features/jobs/api";
import type { Job } from "../features/jobs/types";

import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import LoadingState from "../components/ui/LoadingState";
import EmptyState from "../components/ui/EmptyState";

function formatLabel(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadJobs() {
    try {
      setLoading(true);
      setError("");

      const data = await getJobs({
        keyword,
        location,
        employment_type: employmentType,
      });

      setJobs(data);
    } catch {
      setError("Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <PageContainer className="bg-background">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* HERO */}
        <section className="rounded-3xl bg-gradient-to-br from-primary via-primary to-primary-dark text-white p-8 sm:p-12">
          <p className="text-sm font-semibold text-amber-100/70">
            Your next opportunity starts here
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            <span className="text-accent-light">Find work that moves you forward.</span>
          </h1>

          <p className="mt-4 max-w-xl text-amber-100/70 leading-relaxed">
            Explore opportunities from companies hiring on Careerado and
            discover your next career move.
          </p>

          {/* SEARCH */}
          <div className="mt-8 grid gap-3 rounded-2xl bg-white p-3 shadow-xl md:grid-cols-[1.4fr_1fr_auto]">
            <div className="flex items-center gap-3 rounded-xl border border-border px-4">
              <Search className="h-5 w-5 text-muted" />
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job title, skill, or company"
                className="w-full py-3 outline-none text-ink"
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-border px-4">
              <MapPin className="h-5 w-5 text-muted" />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or remote"
                className="w-full py-3 outline-none text-ink"
              />
            </div>

            <Button variant="accent" onClick={loadJobs}>
              Search Jobs
            </Button>
          </div>
        </section>

        {/* FILTER HEADER */}
        <section className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-ink">Open roles</h2>
            <p className="text-muted mt-1">{jobs.length} opportunities available</p>
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal className="text-muted" />

            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className="rounded-xl border border-border bg-white px-4 py-3 text-ink"
            >
              <option value="">All employment types</option>
              <option value="full_time">Full Time</option>
              <option value="part_time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
            </select>
          </div>
        </section>

        {error && (
          <div className="rounded-xl border border-danger-bg bg-danger-bg p-4 text-danger">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingState message="Loading jobs..." />
        ) : jobs.length === 0 ? (
          <EmptyState title="No jobs found" description="Try changing your search filters." />
        ) : (
          <section className="grid gap-5 lg:grid-cols-2">
            {jobs.map((job) => (
              <Link key={job.id} to={`/jobs/${job.id}`}>
                <Card className="h-full border-border hover:shadow-lg transition">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <BriefcaseBusiness className="h-6 w-6" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-ink">{job.title}</h3>
                      <p className="mt-1 font-medium text-muted">{job.company_name}</p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.location && <Badge>{job.location}</Badge>}
                        <Badge>{formatLabel(job.employment_type)}</Badge>
                      </div>

                      <div className="mt-5 flex justify-between items-center border-t border-border pt-4">
                        <span className="flex items-center gap-1 text-sm text-muted">
                          <Clock3 className="h-4 w-4" />
                          Recently posted
                        </span>

                        <span className="flex items-center text-primary font-semibold">
                          View role
                          <ChevronRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </section>
        )}

      </div>
    </PageContainer>
  );
}