import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="site-shell status-page">
      <main className="section-wrap status-card">
        <p className="eyebrow">ERROR 404</p>
        <h1>Page not found</h1>
        <p>The page you’re looking for doesn’t exist or has been moved.</p>
        <a className="button button-primary" href="/">
          Go home
        </a>
      </main>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="site-shell status-page">
      <main className="section-wrap status-card">
        <p className="eyebrow">SOMETHING WENT WRONG</p>
        <h1>This page didn’t load</h1>
        <p>Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="status-actions">
          <button
            className="button button-primary"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            type="button"
          >
            Try again
          </button>
          <a className="button button-secondary" href="/">
            Go home
          </a>
        </div>
      </main>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "OSSUMX DIGITAL — Think Big. Build Smart. Grow Together." },
      {
        name: "description",
        content:
          "A digital technology and creative solutions agency bringing development, intelligent systems, design and digital growth together.",
      },
      { name: "author", content: "OSSUMX DIGITAL" },
      { name: "theme-color", content: "#f4fbf9" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.webp", type: "image/webp" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preload", as: "image", href: "/logo.webp", type: "image/webp" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
