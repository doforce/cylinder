import config from "@/config"
import { HNServer } from "@/components/hn/hn-server"
import { Suspense } from "react"
import { HNCardFallback } from "@/components/hn/hn-card-fallback"
import { ItemGrid } from "@/components/item-grid"

export default function IndexPage() {
  return (
    <Suspense
      fallback={
        <ItemGrid>
          {Array.from({ length: 6 }).map((_, i) => (
            <HNCardFallback key={i} className="max-w-2xl" />
          ))}
        </ItemGrid>
      }>
      <HNServer tab={config.hnMenu[0]} num={"1"} />
    </Suspense>
  )
}
