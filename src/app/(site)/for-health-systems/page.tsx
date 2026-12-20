import type { Metadata } from "next";
import Link from "next/link";

// This page was folded into /for-you's tabs. public/_redirects asks Cloudflare
// for a 301, but that rule isn't applied on every deploy, so the exported page
// also redirects with an instant meta refresh (React hoists it into <head>).
// That works without JavaScript, on any host. Next's redirect() doesn't: in a
// static export it only redirects from the client-side JavaScript payload.
export const metadata: Metadata = {
  alternates: { canonical: "/for-you/" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <main className="px-6 py-32 text-center">
      <meta httpEquiv="refresh" content="0;url=/for-you/" />
      <p>
        This page has moved to <Link href="/for-you/">For You</Link>.
      </p>
    </main>
  );
}
