/**
 * Social proof for the homepage. Fill these only with real, verifiable
 * material: a quote from an actual user (with written permission), numbers
 * pulled from app data. Never invent them.
 *
 * Anything left null or empty is not rendered in a production build. In
 * `next dev` the empty slots show as dashed placeholders so you can see where
 * they go.
 */
export type Quote = {
  text: string;
  name: string; // "Dr. Jane Okafor, MD"
  role: string; // "Orthopedics · Riverside Spine Clinic · Austin, TX"
  photo?: string; // path under /public, e.g. "/images/proof/okafor.jpg"
};

export type Metric = { value: string; label: string };

export const proof: {
  /** One line under the hero buttons, e.g. "Used by 40 practices in 9 states". */
  heroLine: string | null;
  quote: Quote | null;
  /** Up to two, e.g. { value: "12,400", label: "screenings run" }. */
  metrics: Metric[];
} = {
  heroLine: null,
  quote: null,
  metrics: [],
};

export const showPlaceholders = process.env.NODE_ENV !== "production";
