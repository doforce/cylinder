import { QueryClient } from "@tanstack/react-query"
import { createRouter } from "@tanstack/react-router"
import config from "@/config"
import { NotFound } from "@/components/not-found"
import { routeTree } from "./routeTree.gen"

function parseSearch(searchStr: string) {
  const result: Record<string, string> = {}
  for (const [key, value] of new URLSearchParams(searchStr)) {
    result[key] = value
  }
  return result
}

function stringifySearch(search: Record<string, unknown>) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(search)) {
    if (value === undefined || value === null) continue
    const stringValue =
      typeof value === "string" || typeof value === "number" || typeof value === "boolean"
        ? String(value)
        : JSON.stringify(value)
    if (stringValue !== undefined) {
      params.set(key, stringValue)
    }
  }
  const query = params.toString()
  return query ? `?${query}` : ""
}

export function createAppRouter(queryClient: QueryClient) {
  return createRouter({
    routeTree,
    context: { queryClient },
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultPendingMs: config.pendingMs,
    scrollRestoration: true,
    parseSearch,
    stringifySearch,
    defaultNotFoundComponent: () => <NotFound />,
  })
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createAppRouter>
  }
}
