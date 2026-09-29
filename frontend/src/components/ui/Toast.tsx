import { CheckCircle2, XCircle, Info, X } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose?: () => void;
}

const config = {
  success: {
    icon: CheckCircle2,
    container: "border-success-bg bg-success-bg",
    iconColor: "text-success",
  },
  error: {
    icon: XCircle,
    container: "border-danger-bg bg-danger-bg",
    iconColor: "text-danger",
  },
  info: {
    icon: Info,
    container: "border-primary-light bg-primary-light",
    iconColor: "text-primary",
  },
};

export default function Toast({ message, type = "info", onClose }: ToastProps) {
  const Icon = config[type].icon;

  return (
    <div
      role="status"
      className={`
        fixed top-6 right-6 z-50
        flex items-start gap-3 w-full max-w-sm
        rounded-2xl border bg-white p-4 shadow-xl
        animate-in fade-in slide-in-from-top-2
        ${config[type].container}
      `}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${config[type].iconColor}`} aria-hidden="true" />

      <div className="flex-1 text-sm font-medium text-ink leading-relaxed">
        {message}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-muted transition hover:bg-surface hover:text-ink"
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
