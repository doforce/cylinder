import { Suspense } from "react"
import config from "@/config"
import type { StoriesLoaderData } from "@/lib/hn-query"
import { HNCardFallback } from "@/components/hn/hn-card-fallback"
import { HNFooter } from "@/components/hn/hn-footer"
import { HNFetchCard } from "@/components/hn/hn-fetch-card"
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

export function StoriesView({ data }: { data: StoriesLoaderData }) {
  const { tab, num, indexFrom, total, ids } = data
  return ids.length > 0 ? (
    <div className="flex w-full flex-col items-center">
      <ItemGrid>
        {ids.map((id, index) => (
          <Suspense key={id} fallback={<HNCardFallback className="max-w-2xl" />}>
            <HNFetchCard indexFrom={indexFrom} id={id} index={index} />
          </Suspense>
        ))}
      </ItemGrid>
      <HNFooter className="max-w-2xl" tab={tab} total={total} num={num} />
      <BackTop />
    </div>
  ) : (
    <NoData className="mt-4" />
  )
}
