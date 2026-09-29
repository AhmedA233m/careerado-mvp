import Card from "../ui/Card";

interface CandidateSummaryProps {
  name: string;
  email: string;
  headline: string | null;
  location: string | null;
  bio: string | null;
}

export default function CandidateSummary({
  name,
  email,
  headline,
  location,
  bio,
}: CandidateSummaryProps) {
  return (
    <Card>
      <h2 className="text-2xl font-bold text-ink">{name}</h2>

      <div className="mt-4 space-y-2 text-ink">
        <p>
          <span className="font-medium">Email:</span> {email}
        </p>

        <p>
          <span className="font-medium">Headline:</span> {headline || "Not provided"}
        </p>

        <p>
          <span className="font-medium">Location:</span> {location || "Not provided"}
        </p>

        <div className="mt-4">
          <p className="font-medium">Bio</p>
          <p className="mt-1 whitespace-pre-line text-muted">{bio || "Not provided"}</p>
        </div>
      </div>
    </Card>
  );
}