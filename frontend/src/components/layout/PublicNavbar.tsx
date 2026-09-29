import { Link } from "react-router-dom";

const navLinkClass = `
  px-4 py-2 rounded-lg text-sm font-medium text-muted
  hover:text-primary hover:bg-primary-light
  transition
`;

export default function PublicNavbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-white/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary text-accent text-lg font-black font-display">
            C
          </span>
          <span className="text-2xl font-bold tracking-tight text-accent font-display">
            Career<span className="text-ink">ado</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <Link to="/jobs" className={navLinkClass}>
            Find Jobs
          </Link>
          <Link to="/pricing" className={navLinkClass}>
            For Employers
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden sm:inline-flex px-4 py-2 rounded-lg text-sm font-medium text-ink hover:bg-surface transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent text-ink hover:bg-accent-dark hover:text-white transition shadow-sm"
          >
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
}