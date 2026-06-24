import { QueryClient } from "@tanstack/react-query";
import { createRouter, createHashHistory } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// Single QueryClient for the SPA lifetime.
export const queryClient = new QueryClient();

// Hash history => every URL stays under index.html (e.g. /#/supermarket).
// This is what makes the app work on GitHub Pages with zero server config.
export const getRouter = () => {
  return createRouter({
    routeTree,
    history: createHashHistory(),
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
