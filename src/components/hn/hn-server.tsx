import { Suspense } from "react"
import { useSuspenseQuery } from "@tanstack/react-query"
import { notFound } from "@tanstack/react-router"
import config from "@/config"
import { storyPageQueryOptions } from "@/lib/hn-query"
import type { HNCardItem, HNItem } from "@/lib/types"
import { HNCardFallback } from "@/components/hn/hn-card-fallback"
import { HNFooter } from "@/components/hn/hn-footer"
import { HNCard } from "@/components/hn/hn-card"
import { ItemGrid } from "@/components/item-grid"
import { NoData } from "@/components/no-data"
import BackTop from "@/components/back-top"

export function StoriesPending() {
  return (
    <ItemGrid>
      {Array.from({ length: config.skeletonCount }).map((_, i) => (
        <HNCardFallback key={i} className="max-w-2xl" />
      ))}
    </ItemGrid>
  )
}

function toCardItem(item: HNItem): HNCardItem {
  return {
    title: item.title,
    story_id: item.id,
    url: item.url,
    created_at_i: item.time,
    author: item.by,
    points: item.score,
    num_comments: item.descendants,
  }
}

function StoriesContent({ tab, num }: { tab: string; num: number }) {
  const { data } = useSuspenseQuery(storyPageQueryOptions(tab, num))
  if (!data) {
    throw notFound()
  }
  const { indexFrom, total, items } = data
  return items.length > 0 ? (
    <div className="flex w-full flex-col items-center">
      <ItemGrid>
        {items.map((item, index) => (
          <HNCard key={item.id} indexFrom={indexFrom} index={index} item={toCardItem(item)} />
        ))}
      </ItemGrid>
      <HNFooter className="max-w-2xl" tab={tab} total={total} num={num} />
      <BackTop />
    </div>
  ) : (
    <NoData className="mt-4" />
  )
}

export function StoriesView({ tab, num }: { tab: string; num: number }) {
  return (
    <Suspense fallback={<StoriesPending />}>
      <StoriesContent tab={tab} num={num} />
    </Suspense>
  )
}
