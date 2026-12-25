import { notFound } from "next/navigation"
import config from "@/config"
import { fetchStoriesCached } from "@/lib/hn-cache"
import { Suspense } from "react"
import { HNCardFallback } from "@/components/hn/hn-card-fallback"
import { HNFooter } from "@/components/hn/hn-footer"
import { HNFetchCard } from "@/components/hn/hn-fetch-card"
import { ItemGrid } from "../item-grid"
import { NoData } from "../no-data"
import BackTop from "../back-top"

export async function HNServer({ tab, num }: { tab: string; num: string }) {
  if (!config.hnMenu.includes(tab)) {
    notFound()
  }
  const { hnPageSize } = config
  const page = Number.parseInt(num)
  const indexFrom = hnPageSize * (page - 1)
  let ids = await fetchStoriesCached(tab)
  if (!ids) {
    notFound()
  }
  const total = ids.length
  ids = ids.slice(indexFrom, indexFrom + hnPageSize)
  return ids.length > 0 ? (
    <div className="flex w-full flex-col items-center">
      <ItemGrid>
        {ids.map((id, index) => (
          <Suspense key={id} fallback={<HNCardFallback className="max-w-2xl" />}>
            <HNFetchCard indexFrom={indexFrom} id={id} index={index} />
          </Suspense>
        ))}
      </ItemGrid>
      <HNFooter className="max-w-2xl" tab={tab} total={total} page={page} />
      <BackTop />
    </div>
  ) : (
    <NoData className="mt-4" />
  )
}
