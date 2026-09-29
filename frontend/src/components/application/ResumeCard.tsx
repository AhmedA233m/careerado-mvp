import Card from "../ui/Card";

interface ResumeCardProps {
  resumeUrl: string | null;
}

export default function ResumeCard({ resumeUrl }: ResumeCardProps) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-ink">Resume</h2>

      {resumeUrl ? (
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mt-4 border border-border rounded-lg px-4 py-2 text-sm font-semibold text-primary hover:bg-primary-light transition"
        >
          View Resume
        </a>
      ) : (
        <p className="mt-3 text-muted">No resume uploaded</p>
      )}
    </Card>
  );
}