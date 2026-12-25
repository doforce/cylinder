import { BanIcon, ChevronRightIcon } from "lucide-react"
import { BtnLink } from "./links"

export function NotFound() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <BanIcon className="size-5 stroke-destructive" />
        <span className="text-lg font-semibold">Page Not Found</span>
      </div>
      <BtnLink to="/">
        Return Home
        <ChevronRightIcon className="size-5" />
      </BtnLink>
    </div>
  )
}
