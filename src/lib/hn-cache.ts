import config from "@/config"
import { fetchStories, fetchStory } from "./hn"

interface CacheEntry {
  expires: number
  value: unknown
}

const cache = new Map<string, CacheEntry>()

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

async function cached<T>(key: string, load: () => Promise<T | undefined>) {
  const now = Date.now()
  const hit = cache.get(key)
  if (hit && hit.expires > now) {
    return hit.value as T
  }
  const value = await load()
  if (value !== undefined) {
    prune(now)
    cache.set(key, { expires: Date.now() + config.hnCacheTtl, value })
  }
  return value
}

export function fetchStoriesCached(tab: string) {
  return cached(`stories:${tab}`, () => fetchStories(tab))
}

export function fetchStoryCached(id: number) {
  return cached(`story:${id}`, () => fetchStory(id))
}
