import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  message?: string;
  className?: string;
  skeleton?: boolean;
}

export default function LoadingState({
  message = "Loading...",
  className = "",
  skeleton = false,
}: LoadingStateProps) {
  if (skeleton) {
    return (
      <div
        className={`animate-pulse rounded-2xl bg-surface border border-border h-32 ${className}`}
        role="status"
        aria-label={message}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 p-10 text-sm text-muted ${className}`}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
      <span className="font-medium">{message}</span>
    </div>
  );
}
