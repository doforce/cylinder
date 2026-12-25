import { formatDateTime, toMs } from "@/lib/utils"

export function HNTime({ ux }: { ux: number }) {
  return (
    <time dateTime={new Date(toMs(ux)).toISOString()} className="text-sm">
      {formatDateTime(ux)}
    </time>
  )
}
