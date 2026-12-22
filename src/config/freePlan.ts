import { APP_URL } from "./seo";

// Keep in sync with the app's lib/billing/freeLimits.ts.
export const FREE_QUERIES = 5;
export const FREE_MONTHS = 5;
export const FREE_OFFER = `${FREE_QUERIES} queries a month for ${FREE_MONTHS} months`;
export const FREE_PLAN_FAQ = {
  q: "How does the Free plan work?",
  a: `You get ${FREE_OFFER} from signup. Each screening, follow-up question, API lookup or MCP lookup uses one query when it starts. Your allowance resets on your monthly signup anniversary. Unused queries don’t roll over. After ${FREE_MONTHS} months, you’ll need to upgrade to keep running queries. You won’t be charged automatically.`,
};
export const FREE_SIGNUP_URL = `${APP_URL}/auth/sign-up`;
export const PRO_SIGNUP_URL = `${FREE_SIGNUP_URL}?plan=paid`;
