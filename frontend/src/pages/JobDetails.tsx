import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  FileText,
  MapPin,
  Upload,
  X,
} from "lucide-react";

import { getJobById } from "../features/jobs/api";
import type { Job } from "../features/jobs/types";
import { useAuth } from "../features/auth/AuthContext";
import { applyToJob } from "../features/applications/api";

import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Toast from "../components/ui/Toast";
import LoadingState from "../components/ui/LoadingState";
import EmptyState from "../components/ui/EmptyState";
import { getErrorMessage } from "../utils/error";

function formatLabel(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function JobDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [showApply, setShowApply] = useState(false);

  const coverLetterRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    async function loadJob() {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const data = await getJobById(id);
        setJob(data);
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    }

    loadJob();
  }, [id]);

  // Apply modal: lock page scroll, focus the first field, close on Escape.
  useEffect(() => {
    if (!showApply) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    coverLetterRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !submitting) {
        setShowApply(false);
        setMessage("");
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showApply, submitting]);

  function redirectToLogin() {
    navigate("/login", { state: { from: location.pathname } });
  }

  function openApply() {
    if (!token) {
      redirectToLogin();
      return;
    }

    setMessage("");
    setShowApply(true);
  }

  function closeApply() {
    if (submitting) {
      return;
    }

    setShowApply(false);
    setMessage("");
  }

  async function handleApply() {
    if (!token) {
      redirectToLogin();
      return;
    }

    if (!id) {
      return;
    }

    if (!resume) {
      setMessageType("error");
      setMessage("Please upload your resume before applying.");
      return;
    }

    try {
      setSubmitting(true);

      await applyToJob(token, id, coverLetter, resume);

      setMessageType("success");
      setMessage("Application submitted successfully.");

      setTimeout(() => {
        navigate("/candidate/applications");
      }, 1200);
    } catch (error) {
      setMessageType("error");
      setMessage(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <PageContainer>
        <LoadingState />
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <EmptyState title="Unable to load job" description={error} />
      </PageContainer>
    );
  }

  if (!job) {
    return (
      <PageContainer>
        <EmptyState title="Job not found" description="This job is no longer available." />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="space-y-8 max-w-7xl mx-auto">

        <section className="bg-white border border-border rounded-2xl p-6 sm:p-8">
          <Button variant="secondary" onClick={() => navigate("/jobs")}>
            <ArrowLeft className="size-4" />
            Back to jobs
          </Button>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              {/* <div className="size-14 rounded-2xl bg-primary-light text-primary flex items-center justify-center">
                <BriefcaseBusiness />
              </div> */}

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                {job.title}
              </h1>

              <p className="mt-3 text-xl font-semibold text-muted">{job.company_name}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.location && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-ink">
                    <MapPin className="size-4 text-primary" />
                    {job.location}
                  </span>
                )}

                <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-ink">
                  <Clock3 className="size-4 text-primary" />
                  {formatLabel(job.employment_type)}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-ink">
                  <CalendarDays className="size-4 text-primary" />
                  Posted {formatDate(job.created_at)}
                </span>
              </div>
            </div>

            {/* <Button onClick={openApply} className="px-6 py-3 text-base">
              Apply now
            </Button> */}
          </div>
        </section>

        <section className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
          <div className="space-y-6">
            <Card hover={false} className="p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-4 text-ink">About this role</h2>
              <p className="whitespace-pre-line text-ink leading-7">
                {job.description || <span className="text-muted">No description provided.</span>}
              </p>
            </Card>

            <Card hover={false} className="p-6 sm:p-8 ">
              <h2 className="text-xl font-bold mb-4 text-ink">Requirements</h2>
              <p className="whitespace-pre-line text-ink leading-7">
                {job.requirements || <span className="text-muted">No requirements listed.</span>}
              </p>
            </Card>
          </div>

          <Card hover={false} className="lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-ink">Interested in this role?</h2>

            <p className="mt-2 text-sm text-muted leading-relaxed">
              {token
                ? "Send your cover letter and resume to the hiring team."
                : "Sign in or create an account to apply."}
            </p>

            <Button onClick={openApply} className="mt-5 w-full">
              Apply now
            </Button>
          </Card>
        </section>

      </div>

      {showApply && (
        <div
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-ink/30 backdrop-blur-sm sm:px-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeApply();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-title"
            className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white border border-border shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="apply-title" className="text-xl font-bold text-ink">
                  Apply for this role
                </h2>

                <p className="mt-1 text-sm text-muted">
                  {job.title} at {job.company_name}
                </p>
              </div>

              <button
                type="button"
                onClick={closeApply}
                className="rounded-lg p-1.5 text-muted transition hover:bg-surface hover:text-ink"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <label className="block text-sm font-medium text-ink">
                Cover letter
                <textarea
                  ref={coverLetterRef}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Write a cover letter..."
                  className="mt-2 w-full min-h-40 resize-y border border-border rounded-xl p-4 text-ink font-normal placeholder:text-muted/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light"
                />
              </label>

              <label className="flex items-center gap-4 border border-dashed border-border bg-surface rounded-xl p-4 cursor-pointer transition hover:border-primary">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-light text-primary">
                  {resume ? <FileText className="size-5" /> : <Upload className="size-5" />}
                </span>

                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {resume ? resume.name : "Upload resume"}
                  </span>

                  <span className="block text-xs text-muted">
                    {resume ? "Click to choose a different file" : "PDF, DOC or DOCX"}
                  </span>
                </span>

                <input
                  type="file"
                  className="hidden"
                  accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => setResume(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <Button variant="outline" onClick={closeApply} disabled={submitting}>
                Cancel
              </Button>

              <Button disabled={submitting} onClick={handleApply}>
                {submitting ? "Submitting..." : "Submit application"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {message && (
        <Toast message={message} type={messageType} onClose={() => setMessage("")} />
      )}
    </PageContainer>
  );
}