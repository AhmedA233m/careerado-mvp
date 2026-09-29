import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, Check, CreditCard, LoaderCircle } from "lucide-react";

import { getCurrentSubscription } from "../features/subscriptions/api";
import { useAuth } from "../features/auth/AuthContext";
import type { CurrentSubscription } from "../features/subscriptions/types";

import PageContainer from "../components/layout/PageContainer";
import Button from "../components/ui/Button";

export default function SubscriptionSuccess() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [subscription, setSubscription] = useState<CurrentSubscription | null>(null);
  const [checking, setChecking] = useState(true);
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setChecking(false);
      return;
    }

    const authToken = token;
    let active = true;
    let retryCount = 0;

    async function confirmSubscription() {
      if (!active) {
        return;
      }

      try {
        const data = await getCurrentSubscription(authToken);

        if (data) {
          setSubscription(data);
          setChecking(false);
          return;
        }

        retryCount++;
        setAttempts(retryCount);

        if (retryCount >= 10) {
          setChecking(false);
          return;
        }

        setTimeout(confirmSubscription, 2000);
      } catch (error) {
        setError("Unable to confirm subscription status. Please check your dashboard.");
        setChecking(false);
      }
    }

    confirmSubscription();

    return () => {
      active = false;
    };
  }, [token]);

  const delayed = !checking && !subscription && !error;

  return (
    <PageContainer>
      <div className="max-w-3xl mx-auto space-y-6 py-10">

        <header className="flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-primary text-white font-bold">
            C
          </div>

          <div>
            <p className="font-semibold text-ink">Careerado</p>
            <p className="text-xs text-muted">Employer billing</p>
          </div>
        </header>

        <section className="bg-white border border-border rounded-2xl shadow-sm px-6 py-10 text-center">

          {checking && (
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center size-16 rounded-full bg-primary-light text-primary">
                <LoaderCircle className="size-8 animate-spin" />
              </div>

              <h1 className="mt-7 text-3xl font-semibold text-ink">
                Confirming your subscription...
              </h1>

              <p className="mt-3 text-sm text-muted">Attempt {attempts}/10</p>

              <div className="mt-6 h-2 w-full max-w-xs rounded-full bg-surface overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${Math.min((attempts / 10) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}

          {!checking && error && (
            <div className="flex flex-col items-center">
              <div className="size-16 flex items-center justify-center rounded-full bg-danger-bg text-danger">
                <AlertTriangle className="size-8" />
              </div>

              <h1 className="mt-7 text-2xl font-semibold text-ink">
                We couldn't confirm your subscription
              </h1>

              <p className="mt-3 text-muted">{error}</p>
            </div>
          )}

          {!checking && !error && !delayed && subscription && (
            <div className="flex flex-col items-center">
              <div className="size-16 flex items-center justify-center rounded-full bg-success-bg text-success">
                <Check className="size-8" />
              </div>

              <h1 className="mt-7 text-3xl font-semibold text-ink">Payment Successful</h1>

              <p className="mt-3 text-muted">
                Thank you for upgrading your Careerado account.
              </p>
            </div>
          )}

          {delayed && (
            <div className="flex flex-col items-center">
              <div className="size-16 flex items-center justify-center rounded-full bg-warning-bg text-warning">
                <LoaderCircle className="size-8" />
              </div>

              <h1 className="mt-7 text-2xl font-semibold text-ink">Confirmation Delayed</h1>

              <p className="mt-3 text-muted">
                Your payment was received, but subscription activation is
                taking longer than expected.
              </p>

              <Button onClick={() => navigate("/subscription")} className="mt-6">
                Continue
                <ArrowRight className="size-4" />
              </Button>
            </div>
          )}

        </section>

        {subscription && (
          <section className="bg-white border border-border rounded-2xl shadow-sm p-6 sm:p-8">
            <div className="flex justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-primary font-semibold">
                  Confirmation details
                </p>

                <h2 className="mt-2 text-xl font-semibold text-ink">
                  Subscription Activated
                </h2>
              </div>

              <span className="rounded-full bg-success-bg px-3 py-1 text-sm text-success font-semibold">
                {subscription.status}
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-3 border-t border-border pt-6">
              <div>
                <p className="text-sm text-muted">Plan</p>
                <p className="mt-1 font-semibold text-ink">{subscription.plan.name}</p>
              </div>

              <div>
                <p className="text-sm text-muted">Status</p>
                <p className="mt-1 font-semibold text-ink">{subscription.status}</p>
              </div>

              <div>
                <p className="text-sm text-muted">Renewal Date</p>
                <p className="mt-1 font-semibold text-ink">
                  {subscription.expires_at
                    ? new Date(subscription.expires_at).toLocaleDateString()
                    : "—"}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => navigate("/subscription")} className="flex-1">
                <CreditCard className="size-4" />
                Manage Subscription
              </Button>

              <Button variant="outline" onClick={() => navigate("/dashboard")} className="flex-1">
                Go To Dashboard
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </section>
        )}

      </div>
    </PageContainer>
  );
}