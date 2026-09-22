export interface PlanFeature {

  job_limit: number;

  featured_jobs: boolean;

  analytics: boolean;

}



export interface SubscriptionPlan {

    id: string;

    name: string;

    description: string;

    price: number;

    currency: string;

    billing_interval: string;

    stripe_price_id?: string | null;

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



export interface Payment {

    id:string;

    amount:number;

    currency: string;

    provider:string;

    status:string;

    transaction_id:string | null;

    created_at:string;

}