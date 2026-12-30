"use client";
/**
 * providers.tsx - all client-side providers in one place:
 *  - TanStack Query (server-state cache)
 *  - next-themes (light/dark; dark is handy for the kitchen TV)
 *  - Toaster (sonner notifications)
 * Add a Socket / Tenant provider here when the app needs one.
 */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { useState, type ReactNode } from "react";
import { Toaster } from "@ff/ui";

// Set the Cashier theme and provide the workspace context used by the app.
export function Providers({
  children,
  defaultTheme,
}: {
  children: ReactNode;
  defaultTheme: "light" | "dark" | "sage";
}) {
  // useState so the client is created once per browser session, not on every render.
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 5_000, retry: 1 } },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      <ThemeProvider
        attribute={["class", "data-cashier-theme"]}
        themes={["light", "dark", "sage"]}
        defaultTheme={defaultTheme}
        enableSystem={false}
        enableColorScheme={false}
        storageKey="food-fusion:cashier:theme"
      >
        {children}
        <Toaster richColors position="top-right" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
