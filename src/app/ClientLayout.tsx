"use client";

import ApiBanner from "@/components/ApiBanner";
import Footer from "@/components/home/Footer";
import { HeaderWithMenu } from "@/components/HeaderWithMenu";
import ScrollToTop from "@/components/ScrollToTop";
import { createTheme, MantineProvider } from "@mantine/core";
import { ThemeProvider, useTheme } from "next-themes";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // No preloader: the page is in the exported HTML and shows as soon as it
  // arrives. ThemeProvider's blocking script sets the theme class before first
  // paint, so there's no flash of the wrong theme to cover up.
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <Site>{children}</Site>
    </ThemeProvider>
  );
}

function Site({ children }: { children: React.ReactNode }) {
  const theme = createTheme({});
  const { resolvedTheme } = useTheme();

  return (
    // Mantine follows whichever theme next-themes resolved (System included).
    <MantineProvider theme={theme} forceColorScheme={resolvedTheme === "dark" ? "dark" : "light"}>
      <ApiBanner />
      <HeaderWithMenu />
      {/* Shifts page content down by the banner's height while it is showing. */}
      <div style={{ paddingTop: "var(--api-banner-h, 0px)" }}>{children}</div>
      <Footer />
      <ScrollToTop />
    </MantineProvider>
  );
}
