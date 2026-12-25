import { useQuery } from "@tanstack/react-query"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useCallback, useEffect, useState, useSyncExternalStore } from "react"
import { useDebounce } from "react-use"
import { RotateCcwIcon, SearchIcon, XIcon } from "lucide-react"
import config from "@/config"
import { HNCard } from "@/components/hn/hn-card"
import { ItemGrid } from "@/components/item-grid"
import { NoData } from "@/components/no-data"
import { CommentCard } from "@/components/search/comment-card"
import { HNFilter, type FilterPatch } from "@/components/search/filter"
import { Pagination } from "@/components/search/pagination"
import { Input } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { searchQueryOptions } from "@/lib/hn-query"
import { formatDay, parseDay } from "@/lib/utils"

const defaultSort = config.hnSort[0].key
const defaultTags = config.hnSupportTags[0].key

const emptySubscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

function useHydrated() {
  return useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot)
}

export interface SearchRouteParams {
  sort?: string
  query?: string
  tags?: string
  page?: number
  from?: string
  to?: string
}

function validateSearch(search: Record<string, unknown>): SearchRouteParams {
  const result: SearchRouteParams = {}

  if (typeof search.sort === "string" && config.hnSort.some(s => s.key === search.sort)) {
    result.sort = search.sort
  }

  if (typeof search.tags === "string" && config.hnTags.some(t => t.key === search.tags)) {
    result.tags = search.tags
  }

  if (typeof search.query === "string" && search.query.length > 0) {
    result.query = search.query
  }

  const page =
    typeof search.page === "number"
      ? search.page
      : typeof search.page === "string" && /^\d+$/.test(search.page)
        ? Number(search.page)
        : Number.NaN
  if (Number.isInteger(page) && page >= 0) {
    result.page = page
  }

  if (typeof search.from === "string" && parseDay(search.from)) {
    result.from = search.from
  }

  if (typeof search.to === "string" && parseDay(search.to)) {
    result.to = search.to
  }

  return result
}

export const Route = createFileRoute("/search")({
  validateSearch,
  head: () => ({
    meta: [
      { title: config.search.title },
      { name: "description", content: config.search.description },
      { property: "og:site_name", content: config.textName },
      { property: "og:url", content: `${config.site}/search` },
    ],
  }),
  headers: () => ({ "cache-control": config.searchCacheControl }),
  component: SearchPage,
})

function SearchPage() {
  const params = Route.useSearch()
  const navigate = useNavigate({ from: Route.fullPath })
  const sort = params.sort ?? defaultSort
  const tags = params.tags ?? defaultTags
  const page = params.page ?? 0
  const query = params.query ?? ""
  const from = parseDay(params.from)
  const to = parseDay(params.to)
  const [searchText, setSearchText] = useState(query)
  const hydrated = useHydrated()

  const updateSearch = useCallback(
    (patch: Partial<SearchRouteParams>) => {
      void navigate({
        search: prev => {
          const next: SearchRouteParams = { ...prev, ...patch }
          for (const key of Object.keys(next) as Array<keyof SearchRouteParams>) {
            if (next[key] === undefined) {
              delete next[key]
            }
          }
          return next
        },
        replace: true,
        resetScroll: false,
      })
    },
    [navigate],
  )

  useDebounce(
    () => {
      if (searchText !== query) {
        updateSearch({ query: searchText || undefined, page: undefined })
      }
    },
    200,
    [searchText, query],
  )

  const { data, isLoading } = useQuery({
    ...searchQueryOptions({ sort, tags, page, query, from, to }),
    enabled: hydrated && query.length > 0,
  })

  const loading = query.length > 0 && (!hydrated || isLoading)

  useEffect(() => {
    if (data && data.page !== page) {
      updateSearch({ page: data.page || undefined })
    }
  }, [data, page, updateSearch])

  const onFilterChange = (patch: FilterPatch) => {
    const next: Partial<SearchRouteParams> = { page: undefined }
    if ("sort" in patch) {
      next.sort = patch.sort === defaultSort ? undefined : patch.sort
    }
    if ("tags" in patch) {
      next.tags = patch.tags === defaultTags ? undefined : patch.tags
    }
    if ("from" in patch) {
      next.from = patch.from ? formatDay(patch.from) : undefined
    }
    if ("to" in patch) {
      next.to = patch.to ? formatDay(patch.to) : undefined
    }
    updateSearch(next)
  }

  const onClear = () => {
    setSearchText("")
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-2">
      <div className="relative w-full">
        <span className="absolute inset-y-0 start-0 grid place-content-center pl-3">
          <SearchIcon className="size-4" />
        </span>
        <Input
          autoFocus
          className="indent-5"
          placeholder={config.search.placeholder}
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
        />
        {searchText && (
          <TooltipProvider delayDuration={500}>
            <Tooltip>
              <TooltipTrigger asChild>
                <span
                  onClick={onClear}
                  className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer px-3">
                  <XIcon className="size-4" />
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <p>{config.search.clear}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      <HNFilter state={{ sort, tags, from, to }} onChange={onFilterChange} />
      {loading && <RotateCcwIcon className="my-2 size-5 animate-spin md:size-6" />}
      <ItemGrid>
        {data?.hits.map((item, index) =>
          item._tags.includes("comment") ? (
            <CommentCard {...item} key={`${index}_${item.story_id}`} />
          ) : (
            <HNCard
              index={index}
              key={item.story_id}
              indexFrom={data.hitsPerPage * data.page}
              item={item}
            />
          ),
        )}
      </ItemGrid>
      {data && data.hits.length > 0 ? (
        <Pagination
          nbPages={data.nbPages}
          page={page}
          className="my-2"
          onPageChange={p => updateSearch({ page: p || undefined })}
        />
      ) : query && !loading && (!data || data.hits.length === 0) ? (
        <NoData className="mt-4" />
      ) : (
        <div></div>
      )}
    </div>
  )
}
