import type { QueryClient } from "@tanstack/react-query"
import { queryOptions } from "@tanstack/react-query"
import { notFound } from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"
import config from "@/config"
import { fetchStoriesCached, fetchStoryCached } from "./hn-cache"
import { fetchSearch } from "./hn"
import type { HNItem, HNSearchResult, SearchQuery } from "./types"

export const getStories = createServerFn({ method: "GET" })
  .validator((tab: string) => tab)
  .handler(async ({ data: tab }) => (await fetchStoriesCached(tab)) ?? null)

export const getStory = createServerFn({ method: "GET" })
  .validator((id: number) => id)
  .handler(async ({ data: id }) => (await fetchStoryCached(id)) ?? null)

export const storiesQueryOptions = (tab: string) =>
  queryOptions({
    queryKey: ["hn", "stories", tab],
    queryFn: () => getStories({ data: tab }),
  })

export const storyQueryOptions = (id: number) =>
  queryOptions({
    queryKey: ["hn", "story", id],
    queryFn: (): Promise<HNItem | null> => getStory({ data: id }),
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

export async function loadStoriesPage(queryClient: QueryClient, tab: string, num: string) {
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
  const ids = await queryClient.ensureQueryData(storiesQueryOptions(tab))
  if (!ids) {
    throw notFound()
  }
  const indexFrom = config.hnPageSize * (pageNum - 1)
  const pageIds = ids.slice(indexFrom, indexFrom + config.hnPageSize)
  for (const id of pageIds) {
    void queryClient.prefetchQuery(storyQueryOptions(id))
  }
  return { tab, num: pageNum, indexFrom, total: ids.length, ids: pageIds }
}

export type StoriesLoaderData = Awaited<ReturnType<typeof loadStoriesPage>>
