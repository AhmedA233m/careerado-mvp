import type {
  SubscriptionPlan,
  CurrentSubscription,
} from "./types";


import {
  apiRequest,
} from "../../services/api";



export async function getPlans(): Promise<SubscriptionPlan[]> {

  return apiRequest<SubscriptionPlan[]>(
    "/plans",
    {
      method: "GET",
    },
  );

}



export async function createCheckout(
  planId: string,
  token: string,
): Promise<{
  checkout_url: string;
}> {


  return apiRequest<{
    checkout_url: string;
  }>(
    "/subscription/checkout",
    {
      method: "POST",

      token,

      body: {
        plan_id: planId,
      },
    },
  );

}



export async function getCurrentSubscription(
  token: string,
): Promise<CurrentSubscription | null> {


  return apiRequest<CurrentSubscription | null>(
    "/subscription/current",
    {
      method: "GET",
      token,
    },
  );

}



export async function cancelSubscription(
  token: string,
): Promise<CurrentSubscription | null> {


  return apiRequest<CurrentSubscription | null>(
    "/subscription/cancel",
    {
      method: "POST",
      token,
    },
  );

}