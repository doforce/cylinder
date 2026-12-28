import type { QueryClient } from "@tanstack/react-query"
import { queryOptions } from "@tanstack/react-query"
import { notFound } from "@tanstack/react-router"
import config from "@/config"
import { fetchSearch, fetchStories, fetchStory } from "./hn"

export const storyIdsQueryOptions = (tab: string) =>
  queryOptions({
    queryKey: ["hn", "storyIds", tab],
    queryFn: ({ signal }) => fetchStories(tab, signal),
  })

export const storyItemQueryOptions = (id: number) =>
  queryOptions({
    queryKey: ["hn", "storyItem", id],
    queryFn: ({ signal }) => fetchStory(id, signal),
  })

export const searchQueryOptions = (q: Parameters<typeof fetchSearch>[0]) =>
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
    queryFn: async ({ signal }) => fetchSearch(q, signal),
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

export function pageStoryIds(ids: number[], num: number) {
  const indexFrom = config.hnPageSize * (num - 1)
  return { indexFrom, pageIds: ids.slice(indexFrom, indexFrom + config.hnPageSize) }
}

export function prefetchStoryPage(queryClient: QueryClient, tab: string, num: number) {
  void queryClient
    .fetchQuery(storyIdsQueryOptions(tab))
    .then(ids => {
      if (!ids) return
      const { pageIds } = pageStoryIds(ids, num)
      for (const id of pageIds) {
        void queryClient.prefetchQuery(storyItemQueryOptions(id))
      }
    })
    .catch(() => {})
}
