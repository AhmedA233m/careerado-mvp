export interface PlanFeature {

  job_limit: number;

  featured_jobs: boolean;

  analytics: boolean;

}



export interface SubscriptionPlan {

  id: string;

  name: string;

  description: string | null;

  price: number;

  features: PlanFeature[];

}



export interface CurrentSubscription {

  id: string;

  status: string;

  started_at: string;

  expires_at: string | null;

  cancel_at_period_end: boolean;

  plan: SubscriptionPlan;

}