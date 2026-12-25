import type { QueryClient } from "@tanstack/react-query"
import { queryOptions } from "@tanstack/react-query"
import { notFound } from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"
import config from "@/config"
import { fetchStoryPageCached } from "./hn-cache"
import { fetchSearch } from "./hn"
import type { HNSearchResult, SearchQuery } from "./types"

export const getStoryPage = createServerFn({ method: "GET" })
  .validator((input: { tab: string; num: number }) => input)
  .handler(async ({ data: { tab, num } }) => {
    if (!config.hnMenu.includes(tab)) return null
    if (!Number.isSafeInteger(num) || num < 1) return null
    return (await fetchStoryPageCached(tab, num)) ?? null
  })

export const storyPageQueryOptions = (tab: string, num: number) =>
  queryOptions({
    queryKey: ["hn", "storyPage", tab, num],
    queryFn: () => getStoryPage({ data: { tab, num } }),
  })

export const searchQueryOptions = (q: SearchQuery) =>
  queryOptions({
    queryKey: [
      "hn",
      "search",
      q.sort,
      q.query,
      q.tags,
      q.page,
      q.from?.getTime() ?? null,
      q.to?.getTime() ?? null,
    ],
    queryFn: async (): Promise<HNSearchResult | null> => (await fetchSearch(q)) ?? null,
  })

export function storiesPageParams(tab: string, num: string) {
  if (!config.hnMenu.includes(tab)) {
    throw notFound()
  }
  if (!/^\d+$/.test(num)) {
    throw notFound()
  }
  const pageNum = Number(num)
  if (!Number.isSafeInteger(pageNum) || pageNum < 1) {
    throw notFound()
  }
  return { tab, num: pageNum }
}

export async function loadStoryPage(queryClient: QueryClient, tab: string, num: number) {
  const options = storyPageQueryOptions(tab, num)
  if (import.meta.env.SSR) {
    void queryClient.prefetchQuery(options)
    return
  }
  await queryClient.ensureQueryData(options)
}
