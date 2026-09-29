import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "outline";
}

const variants: Record<string, string> = {
  default: "bg-primary-light text-primary border-primary-light",
  success: "bg-success-bg text-success border-success-bg",
  warning: "bg-warning-bg text-warning border-warning-bg",
  danger: "bg-danger-bg text-danger border-danger-bg",
  outline: "bg-white text-ink border-border",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full border
        px-3 py-1 text-xs font-semibold
        transition-colors
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
