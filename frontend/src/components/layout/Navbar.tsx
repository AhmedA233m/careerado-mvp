import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/AuthContext";
import Button from "../ui/Button";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function linkClass(path: string) {
    const active = location.pathname.startsWith(path);
    return `
      px-4 py-2 rounded-lg text-sm font-medium transition
      ${active ? "bg-primary-light text-primary font-semibold" : "text-muted hover:text-ink hover:bg-surface"}
    `;
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-white/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-6">

        {/* Brand */}
        <Link
          to={user?.role === "employer" ? "/employer/dashboard" : "/candidate/dashboard"}
          className="flex items-center gap-2"
        >
          <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary text-accent font-black text-lg font-display">
            C
          </span>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-accent font-display">
              Career<span className="text-ink">ado</span>
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {user?.role === "candidate" && (
            <>
              <Link to="/candidate/dashboard" className={linkClass("/candidate/dashboard")}>
                Dashboard
              </Link>
              <Link to="/jobs" className={linkClass("/jobs")}>
                Find Jobs
              </Link>
              <Link to="/candidate/applications" className={linkClass("/candidate/applications")}>
                Applications
              </Link>
              <Link to="/candidate/profile" className={linkClass("/candidate/profile")}>
                Profile
              </Link>
            </>
          )}

          {user?.role === "employer" && (
            <>
              <Link to="/employer/dashboard" className={linkClass("/employer/dashboard")}>
                Dashboard
              </Link>
              <Link to="/employer/company" className={linkClass("/employer/company")}>
                Company
              </Link>
              <Link to="/employer/jobs" className={linkClass("/employer/jobs")}>
                Jobs
              </Link>
              <Link to="/employer/applications" className={linkClass("/employer/applications")}>
                Applicants
              </Link>
              <Link to="/subscription" className={linkClass("/subscription")}>
                Subscription
              </Link>
            </>
          )}
        </div>

        {/* Account */}
        <div className="flex items-center gap-5">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-sm font-semibold text-ink">
              {user?.name}
            </span>
            <span className="text-xs text-muted capitalize">
              {user?.role}
            </span>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

      </div>
    </nav>
  );
}