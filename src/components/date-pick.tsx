import { ReactNode, Suspense, lazy, useState } from "react"
import { CalendarDaysIcon, XIcon } from "lucide-react"
import { cn, displayDate } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverTrigger } from "@/components/ui/popover"

const DatePickContent = lazy(() =>
  import("./date-pick-content").then(module => ({ default: module.DatePickContent })),
)

export function DatePick({
  className,
  date,
  setDate,
  children,
}: {
  className?: string
  date?: Date
  setDate: (s?: Date) => void
  children?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn("flex items-center justify-between px-2", className)}>
          <div className="flex items-center gap-1">
            <CalendarDaysIcon className="size-4" />
            {date ? <span>{displayDate(date)}</span> : <>{children}</>}
          </div>
          {date && (
            <span onClick={() => setDate(undefined)} className="cursor-pointer rounded p-1">
              <XIcon className="size-3 transition-transform hover:rotate-12 hover:text-accent-foreground" />
            </span>
          )}
        </Button>
      </PopoverTrigger>
      {open && (
        <Suspense fallback={null}>
          <DatePickContent date={date} setDate={setDate} />
        </Suspense>
      )}
    </Popover>
  )
}
