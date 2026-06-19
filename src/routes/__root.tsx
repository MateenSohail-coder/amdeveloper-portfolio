import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import { PageTransition } from "@/components/PageTransition";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-display-hero" style={{ color: "var(--ink)" }}>
          404
        </h1>
        <p className="mt-4 text-body-lead text-[var(--ink-muted)]">
          This page isn't here. Maybe it never was.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--accent)] px-6 py-3 text-nav-label text-[var(--accent-ink)]"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-heading-section" style={{ color: "var(--ink)" }}>
          Something broke.
        </h1>
        <p className="mt-3 text-sm text-[var(--ink-muted)]">{error.message}</p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-[var(--radius-pill)] bg-[var(--accent)] px-5 py-2.5 text-nav-label text-[var(--accent-ink)]"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-[var(--radius-pill)] px-5 py-2.5 text-nav-label text-[var(--ink)]"
            style={{ border: "1px solid var(--border-subtle)" }}
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "dev.maker — Full-stack developer portfolio" },
      {
        name: "description",
        content:
          "AM Dev portfolio of a full-stack MERN + Next.js developer. Selected work, services, and contact.",
      },
      { name: "author", content: "dev.maker" },
      { property: "og:title", content: "dev.maker — Full-stack developer portfolio" },
      {
        property: "og:description",
        content:
          "AM Dev portfolio of a full-stack MERN + Next.js developer. Selected work, services, and contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "dev.maker — Full-stack developer portfolio" },
      {
        name: "twitter:description",
        content:
          "AM Dev portfolio of a full-stack MERN + Next.js developer. Selected work, services, and contact.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6ac89fea-81bd-4567-94cc-d78376364396/id-preview-029fa067--a873380b-1de6-400e-918a-2e6a9155477a.lovable.app-1781758610279.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6ac89fea-81bd-4567-94cc-d78376364396/id-preview-029fa067--a873380b-1de6-400e-918a-2e6a9155477a.lovable.app-1781758610279.png",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Inter:wght@300;400;600;800&display=swap",
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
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
      <ThemeProvider>
        <Nav />
        <main>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
