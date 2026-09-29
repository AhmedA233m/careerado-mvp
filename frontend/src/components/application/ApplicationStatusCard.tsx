import Card from "../ui/Card";
import Badge from "../ui/Badge";

interface ApplicationStatusCardProps {
  status: "submitted" | "reviewing" | "accepted" | "rejected";
}

function formatStatus(status: string) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function statusVariant(status: string) {
  if (status === "accepted") {
    return "success";
  }

  if (status === "rejected") {
    return "danger";
  }

  if (status === "reviewing") {
    return "warning";
  }

  return "default";
}

export default function ApplicationStatusCard({ status }: ApplicationStatusCardProps) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-ink">Application Status</h2>

      <div className="mt-4">
        <Badge variant={statusVariant(status)}>{formatStatus(status)}</Badge>
      </div>
    </Card>
  );
}