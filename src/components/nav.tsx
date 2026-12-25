import { Link, useLocation } from "@tanstack/react-router"
import config from "@/config"
import { cn } from "@/lib/utils"
import { hoverLinkClass } from "./links"
import { SearchIcon } from "lucide-react"

export function NavLinks({ className }: { className?: string; onClickMenu?: () => void }) {
  const { pathname } = useLocation()
  const { hnMenu, tabLabel } = config

  const matchPath = (item: string) => {
    const match = pathname.match(item)
    return match || (!match && pathname === "/" && item == hnMenu[0])
  }

  return (
    <div className={cn("flex flex-wrap gap-1 text-sm md:gap-2", className)}>
      {hnMenu.map(item => (
        <Link
          key={item}
          to="/$tab/$num"
          params={{ tab: item, num: "1" }}
          title={item}
          aria-label={`Go to ${item} page`}
          className={cn(
            hoverLinkClass,
            "px-2 py-1",
            matchPath(item) ? "bg-accent" : "",
            className,
          )}>
          {tabLabel(item)}
        </Link>
      ))}
      <Link
        to="/search"
        title="search"
        aria-label="Go to search page"
        className={cn(
          hoverLinkClass,
          "px-2 py-1",
          matchPath("search") ? "bg-accent" : "",
          className,
        )}>
        <SearchIcon className="size-5" />
      </Link>
    </div>
  )
}
