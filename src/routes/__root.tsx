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
import { ShopProvider } from "@/context/shop";
import { Toaster } from "@/components/ui/sonner";
import { isMaintenanceMode } from "@/lib/site-mode";
import { Hammer, Clock3 } from "lucide-react";
import { WhatsAppChatButton } from "@/components/whatsapp-chat-button";

function MaintenancePage() {
  useEffect(() => {
    document.title = "Website Under Maintenance — Jain Desi and Pure";
  }, []);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--primary-soft)_0,_transparent_55%)]" />
      <section className="relative w-full max-w-lg rounded-3xl border border-border bg-card/95 p-8 text-center shadow-lift sm:p-12">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-primary-soft text-primary">
          <Hammer className="size-7" aria-hidden="true" />
        </div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-primary">
          Maintenance in progress
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          We are working on something better
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
          Our website is temporarily unavailable while we make improvements. Please check back
          shortly.
        </p>
        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground">
          <Clock3 className="size-4 text-primary" aria-hidden="true" />
          Back soon
        </div>
      </section>
    </main>
  );
}

function NotFoundComponent() {
  if (isMaintenanceMode) {
    return <MaintenancePage />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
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
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-2xl text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-left">
          <p className="text-xs font-semibold uppercase tracking-wide text-destructive">Error</p>
          <pre className="mt-2 whitespace-pre-wrap break-all text-xs text-foreground">
            {error.message}
            {error.stack ? `\n\n${error.stack}` : ""}
          </pre>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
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
      { title: "Jain Desi and Pure — Pure Desi Taste, Naturally Better" },
      {
        name: "description",
        content:
          "Cold pressed oils, desi ghee, dals, attas, spices and traditional Indian foods delivered fast.",
      },
      { name: "author", content: "Jain Desi and Pure" },
      { property: "og:title", content: "Jain Desi and Pure" },
      { property: "og:description", content: "Pure Desi Taste, Naturally Better." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "https://admin.jaindesipure.co.in/media/categories/logo.jpg",
        type: "image/jpeg",
      },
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
      <ShopProvider>
        {isMaintenanceMode ? <MaintenancePage /> : <Outlet />}
        {!isMaintenanceMode && <WhatsAppChatButton />}
        <Toaster position="bottom-center" richColors />
      </ShopProvider>
    </QueryClientProvider>
  );
}
