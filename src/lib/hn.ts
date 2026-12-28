import config from "@/config"
import type { HNItem, HNSearchResult, SearchQuery } from "./types"
import { endOfDayTimestamp, toTimestamp } from "./utils"

export async function request<T>(url: string, caller: string, signal?: AbortSignal): Promise<T> {
  const signals = [AbortSignal.timeout(config.requestTimeoutMs)]
  if (signal) signals.push(signal)
  try {
    const resp = await fetch(url, { signal: AbortSignal.any(signals) })
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`)
    }
    return await resp.json()
  } catch (e) {
    if (signal?.aborted) throw e
    console.error(caller, "ERROR", url, (e as Error).message)
    throw e
  }
}

export function fetchStories(tab: string, signal?: AbortSignal) {
  return request<number[] | null>(`${config.hnBase}${tab}.json`, "fetchStories", signal)
}

export function fetchStory(id: number, signal?: AbortSignal) {
  return request<HNItem | null>(`${config.hnBase}item/${id}.json`, "fetchStory", signal)
}

export function fetchSearch(q: SearchQuery, signal?: AbortSignal) {
  const { from, to, query, tags, page, sort } = q
  const numericFilters = [
    from ? `created_at_i>=${toTimestamp(from)}` : undefined,
    to ? `created_at_i<${endOfDayTimestamp(to)}` : undefined,
  ].filter(Boolean)
  const params = {
    page,
    tags: tags === config.hnAllTag.key ? undefined : tags,
    query,
    numericFilters: numericFilters.length > 0 ? numericFilters.join(",") : undefined,
    hitsPerPage: config.hnPageSize,
  }
  const qs = Object.entries(params)
    .filter(([, val]) => val !== undefined)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val as string)}`)
    .join("&")
  return request<HNSearchResult>(`${config.hnSearchBase}/${sort}?${qs}`, "fetchSearch", signal)
}
