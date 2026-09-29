import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "outline" | "danger" | "ghost";
  loading?: boolean;
}

const variants: Record<string, string> = {
  primary: `
    bg-primary text-white shadow-sm
    hover:bg-primary-dark
    focus:ring-primary-light
  `,
  secondary: `
    bg-primary-light text-primary
    hover:bg-primary-light/70
    focus:ring-primary-light
  `,
  accent: `
    bg-accent text-ink shadow-sm
    hover:bg-accent-dark hover:text-white
    focus:ring-accent-light
  `,
  outline: `
    border border-border bg-white text-ink
    hover:bg-surface
    focus:ring-border
  `,
  danger: `
    bg-danger text-white
    hover:opacity-90
    focus:ring-danger-bg
  `,
  ghost: `
    text-ink
    hover:bg-surface
    focus:ring-border
  `,
};

export default function Button({
  children,
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl px-5 py-2.5
        text-sm font-semibold
        transition-all duration-200
        outline-none focus:ring-2
        disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
