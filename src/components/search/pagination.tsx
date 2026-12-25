import { useMemo } from "react"
import { ChevronRightIcon, ChevronLeftIcon } from "lucide-react"
import { PageBtn } from "@/components/page-btn"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

function buildPageList(page: number, nbPages: number) {
  let list = Array.from({ length: nbPages }, (_, index) => index).filter(
    x => x <= 2 || x >= nbPages - 3,
  )
  if (!list.includes(page)) {
    list.push(page)
  }
  list.sort((a, b) => a - b)
  if (nbPages > 6) {
    list = [...list.slice(0, 3), -1, ...list.slice(3)]
  }
  return list
}

export function Pagination({
  className,
  nbPages,
  page,
  onPageChange,
}: {
  className?: string
  nbPages: number
  page: number
  onPageChange: (page: number) => void
}) {
  const list = useMemo(() => buildPageList(page, nbPages), [page, nbPages])
  const pageList = useMemo(() => Array.from({ length: nbPages }, (_, index) => index), [nbPages])

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-3 md:flex-row",
        className,
      )}>
      <div className="flex gap-1.5">
        <PageBtn onClick={() => onPageChange(page - 1)} disable={page == 0} className="mr-1">
          <ChevronLeftIcon className="size-4" />
        </PageBtn>
        {list.map(p => (
          <PageBtn
            active={page === p}
            disable={p === -1}
            key={`p-${p}`}
            onClick={() => p !== -1 && onPageChange(p)}>
            {p === -1 ? "..." : p + 1}
          </PageBtn>
        ))}
        <PageBtn
          onClick={() => onPageChange(page + 1)}
          disable={page >= nbPages - 1}
          className="mx-1">
          <ChevronRightIcon className="size-4" />
        </PageBtn>
      </div>
      <Select value={page.toString()} onValueChange={v => onPageChange(Number.parseInt(v))}>
        <SelectTrigger className="h-8 w-fit gap-0.5 transition duration-300 md:h-9">
          <SelectValue placeholder="Select a page" />
        </SelectTrigger>
        <SelectContent>
          {pageList.map(p => (
            <SelectItem key={`select-${p}`} value={p.toString()}>
              {p + 1}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
