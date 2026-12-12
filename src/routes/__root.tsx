import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ScrollCharacter } from "@/components/ScrollCharacter";

function NotFoundComponent() {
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

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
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
      { title: "Kompleksitas Komputasi — Jamil Faiz" },
      {
        name: "description",
        content:
          "Penjelasan lengkap Kompleksitas Komputasi: pengertian, cara mengukur, kaitannya dengan bahasa formal dan otomata, serta kelas P, NP, NP-Hard, dan NP-Complete.",
      },
      { name: "author", content: "Jamil Faiz" },
      { property: "og:title", content: "Kompleksitas Komputasi — Jamil Faiz" },
      {
        property: "og:description",
        content:
          "Penjelasan lengkap Kompleksitas Komputasi: pengertian, cara mengukur, kaitannya dengan bahasa formal dan otomata, serta kelas P, NP, NP-Hard, dan NP-Complete.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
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

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5">
      <div
        className="h-full bg-gradient-primary transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

const navLinks = [
  { href: "#video", label: "Video" },
  { href: "#mengukur", label: "Pengukuran" },
  { href: "#kelas", label: "Kelas P & NP" },
];

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isCfl = pathname === "/cfl";
  const isPemanfaatan = pathname === "/pemanfaatan";
  const isLanguageLesson = isCfl || isPemanfaatan;

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-10 border-b border-border/60 bg-background/85 backdrop-blur-xl">
          <div className="mx-auto flex max-w-4xl items-center gap-3 px-5 py-3">
            <Link to="/" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground shadow-soft">
              {isCfl ? "CFL" : isPemanfaatan ? "TB" : "KC"}
            </Link>
            <span className="font-display text-sm font-semibold text-navy sm:text-base">
              {isCfl ? "Bahasa Bebas Konteks" : isPemanfaatan ? "Pemanfaatan Bahasa Formal & Otomata" : "Kompleksitas Komputasi"}
            </span>
            <nav className="ml-auto hidden items-center gap-1 lg:flex">
              {!isLanguageLesson && navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-highlight/70 hover:text-primary"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <ScrollProgress />
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-8 sm:py-10">
          <Outlet />
        </main>

        {!isLanguageLesson && <ScrollCharacter />}

        <footer className="relative overflow-hidden border-t border-border/60 bg-gradient-navy text-primary-foreground">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
          <div className="relative mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-5 text-xs">
            <span className="font-display font-semibold">Jamil Faiz</span>
            <span className="font-mono text-primary-foreground/70">D121251031</span>
            <span className="text-primary-foreground/70">Informatika A</span>
            <a
              href="#top"
              className="ml-auto rounded-full border border-primary-foreground/25 px-4 py-1.5 text-xs font-semibold transition-colors hover:border-primary-glow/60 hover:bg-primary-foreground/10"
            >
              ↑ Ke atas
            </a>
          </div>
        </footer>
      </div>
    </QueryClientProvider>
  );
}
