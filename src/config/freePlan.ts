import { APP_URL } from "./seo";

// Keep in sync with the app's lib/billing/freeLimits.ts.
export const FREE_QUERIES = 5;
export const FREE_MONTHS = 5;
export const FREE_OFFER = `${FREE_QUERIES} queries a month for ${FREE_MONTHS} months`;
export const FREE_SIGNUP_URL = `${APP_URL}/auth/sign-up`;
export const PRO_SIGNUP_URL = `${FREE_SIGNUP_URL}?plan=paid`;
