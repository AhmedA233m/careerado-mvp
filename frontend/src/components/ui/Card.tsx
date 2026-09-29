import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
  ...props
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-border bg-white p-6 shadow-sm
        transition-all duration-200
        ${hover ? "hover:-translate-y-0.5 hover:shadow-lg hover:border-primary-light" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
