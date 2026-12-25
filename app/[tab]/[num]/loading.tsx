import { HNCardFallback } from "@/components/hn/hn-card-fallback"
import { ItemGrid } from "@/components/item-grid"

export default function Loading() {
  return (
    <ItemGrid>
      {Array.from({ length: 6 }).map((_, i) => (
        <HNCardFallback key={i} className="max-w-2xl" />
      ))}
    </ItemGrid>
  )
}
