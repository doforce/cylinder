import { useQueries, useQuery } from "@tanstack/react-query"
import config from "@/config"
import { pageStoryIds, storyIdsQueryOptions, storyItemQueryOptions } from "@/lib/hn-query"
import { HNCardFallback } from "@/components/hn/hn-card-fallback"
import { HNFooter } from "@/components/hn/hn-footer"
import { HNCard } from "@/components/hn/hn-card"
import { ItemGrid } from "@/components/item-grid"
import { LoadError } from "@/components/load-error"
import { NoData } from "@/components/no-data"
import BackTop from "@/components/back-top"

export function StoriesPending({ count = config.hnPageSize }: { count?: number } = {}) {
  return (
    <ItemGrid>
      {Array.from({ length: count }).map((_, i) => (
        <HNCardFallback key={i} className="max-w-2xl" />
      ))}
    </ItemGrid>
  )
}

export function StoriesView({ tab, num }: { tab: string; num: number }) {
  const idsQuery = useQuery(storyIdsQueryOptions(tab))
  const ids = idsQuery.data ?? []
  const { indexFrom, pageIds } = pageStoryIds(ids, num)
  const itemQueries = useQueries({
    queries: pageIds.map(id => storyItemQueryOptions(id)),
  })

  if (idsQuery.isPending) {
    return <StoriesPending />
  }

  if (idsQuery.isError) {
    return <LoadError className="mt-4" onRetry={() => void idsQuery.refetch()} />
  }

  if (!ids.length || pageIds.length === 0) {
    return <NoData className="mt-4" />
  }

  const isLoading = itemQueries.some(q => q.isPending)
  const loaded = itemQueries
    .map((q, i) => ({ offset: i, item: q.data }))
    .filter(
      (entry): entry is { offset: number; item: NonNullable<typeof entry.item> } =>
        entry.item !== null && entry.item !== undefined,
    )
  const failedCount = itemQueries.filter(q => q.isError).length

  if (isLoading) {
    return <StoriesPending count={Math.min(config.hnPageSize, pageIds.length)} />
  }

  if (loaded.length === 0) {
    return (
      <LoadError
        className="mt-4"
        onRetry={() => {
          for (const q of itemQueries) {
            if (q.isError) void q.refetch()
          }
        }}
      />
    )
  }

  return (
    <div className="flex w-full flex-col items-center">
      <ItemGrid>
        {loaded.map(({ offset, item }) => (
          <HNCard
            key={item.id}
            index={offset}
            indexFrom={indexFrom}
            item={{
              title: item.title,
              story_id: item.id,
              url: item.url,
              created_at_i: item.time,
              author: item.by,
              points: item.score,
              num_comments: item.descendants,
            }}
          />
        ))}
      </ItemGrid>
      {failedCount > 0 && (
        <LoadError
          className="mt-2 text-center text-xs opacity-80"
          onRetry={() => {
            for (const q of itemQueries) {
              if (q.isError) void q.refetch()
            }
          }}
        />
      )}
      <HNFooter className="max-w-2xl" tab={tab} total={ids.length} num={num} />
      <BackTop />
    </div>
  )
}
