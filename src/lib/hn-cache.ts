import config from "@/config"
import { fetchStories, fetchStory } from "./hn"
import type { HNItem } from "./types"

interface CacheEntry {
  expires: number
  value: unknown
}

const cache = new Map<string, CacheEntry>()
const inflight = new Map<string, Promise<unknown>>()

function prune(now: number) {
  for (const [key, entry] of cache) {
    if (entry.expires <= now) {
      cache.delete(key)
    }
  }
  while (cache.size >= config.hnCacheMaxEntries) {
    const oldest = cache.keys().next()
    if (oldest.done) break
    cache.delete(oldest.value)
  }
}

function cached<T>(key: string, load: () => Promise<T | undefined>) {
  const now = Date.now()
  const hit = cache.get(key)
  if (hit && hit.expires > now) {
    return Promise.resolve(hit.value as T)
  }
  const pending = inflight.get(key)
  if (pending) {
    return pending as Promise<T>
  }
  const promise = load()
    .then(value => {
      if (value !== undefined) {
        prune(Date.now())
        cache.set(key, { expires: Date.now() + config.hnCacheTtl, value })
      }
      return value
    })
    .finally(() => {
      inflight.delete(key)
    })
  inflight.set(key, promise)
  return promise
}

export function fetchStoriesCached(tab: string) {
  return cached(`stories:${tab}`, () => fetchStories(tab))
}

export function fetchStoryCached(id: number) {
  return cached(`story:${id}`, () => fetchStory(id))
}

export async function fetchStoryPageCached(tab: string, num: number) {
  const ids = await fetchStoriesCached(tab)
  if (!ids) return undefined
  const indexFrom = config.hnPageSize * (num - 1)
  const pageIds = ids.slice(indexFrom, indexFrom + config.hnPageSize)
  const items = await Promise.all(pageIds.map(id => fetchStoryCached(id)))
  return {
    indexFrom,
    total: ids.length,
    items: items.filter((item): item is HNItem => item !== undefined),
  }
}

export type StoryPage = NonNullable<Awaited<ReturnType<typeof fetchStoryPageCached>>>
