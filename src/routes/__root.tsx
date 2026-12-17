import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CSHIC | Constitution State Housing Initiative Coalition — Attainable Homeownership in Connecticut" },
      {
        name: "description",
        content:
          "CSHIC is a Connecticut nonprofit building pathways to attainable homeownership for middle-class households across the state.",
      },
      { name: "theme-color", content: "#16202b" },
      { property: "og:url", content: "https://cshic.org/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: "{\"@context\":\"https://schema.org\",\"@type\":\"NGO\",\"name\":\"Constitution State Housing Initiative Coalition\",\"alternateName\":[\"CSHIC\",\"Constitution State Housing Initiative\"],\"url\":\"https://cshic.org\",\"logo\":\"https://cshic.org/logo/cshic-logo.svg\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Milford\",\"addressRegion\":\"CT\",\"addressCountry\":\"US\"}}",
      },
    ],
    links: [
      { rel: "canonical", href: "https://cshic.org/" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Hanken+Grotesk:wght@400;500;600;700&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.svg" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
