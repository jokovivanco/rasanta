import * as React from "react";
import { Outlet, createRootRoute, useMatches } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";

export const Route = createRootRoute({
  beforeLoad: () => ({ getTitle: () => "Rasanta" }),
  component: RootComponent,
});

function RootComponent() {
  const matches = useMatches();

  React.useEffect(() => {
    // Set document title based on lowest matching route with a title
    const breadcrumbPromises = [...matches]
      .reverse()
      .map((match, index) => {
        if (!("getTitle" in match.context)) {
          if (index === 0 && import.meta.env.DEV) {
            console.warn("no getTitle", match.pathname, match);
          }
          return undefined;
        }
        const { context } = match;
        return context.getTitle();
      })
      .filter(Boolean);
    void Promise.all(breadcrumbPromises).then((titles) => {
      document.title = titles.join(" · ");
      return titles;
    });
  }, [matches]);

  return (
    <React.Fragment>
      <Outlet />
      <Toaster />
      {import.meta.env.VITE_MODE === "development" && (
        <>
          <ReactQueryDevtools buttonPosition="bottom-right" />
          <TanStackRouterDevtools position="bottom-left" />
        </>
      )}
    </React.Fragment>
  );
}
