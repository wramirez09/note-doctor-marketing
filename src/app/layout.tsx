import { ColorSchemeScript } from "@mantine/core";
import "@mantine/core/styles.css";
import { Metadata } from "next";
import "../styles/index.css";
import "../styles/prism-vsc-dark-plus.css";
import Script from "next/script";
import ClientLayout from "./ClientLayout";
import { pageMetadata, SITE_URL } from "@/config/seo";

// Google Analytics 4 — NoteDoctor.AI_Marketing account/property (G-XR7VW0E6ZF).
// Loaded only in production so local dev doesn't pollute the property.
const GA_MEASUREMENT_ID = "G-XR7VW0E6ZF";
const isProduction = process.env.NODE_ENV === "production";

// Pages set their own title, description and canonical through
// pageMetadata(). What is here is the fallback, plus metadataBase, which
// turns every relative URL (canonicals, og:url, and the file-based
// opengraph-image.jpg / twitter-image.jpg) into an absolute notedoctor.ai one.
// Without it Next.js resolves them against http://localhost:3000.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "NoteDoctor.AI | AI-Powered Prior Authorization Screening",
    description:
      "AI prior authorization screening for physicians and health systems: check Medicare and commercial payer requirements before you submit.",
    path: "/",
  }),
  // The fallback must not claim to be the homepage on every page that
  // forgets to set its own canonical.
  alternates: undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // scroll-padding-top lives in index.css so it can track the ApiBanner height
    <html suppressHydrationWarning={true} className="!scroll-smooth" lang="en">
      <head>
        <ColorSchemeScript />
        {isProduction && (
          <>
            {/* Google tag (gtag.js) */}
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
