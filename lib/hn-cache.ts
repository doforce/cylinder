import { cacheLife } from "next/cache"
import { fetchStories, fetchStory } from "./hn"

export async function fetchStoriesCached(tab: string) {
  "use cache"
  cacheLife({ stale: 60, revalidate: 60, expire: 300 })
  return await fetchStories(tab)
}

export async function fetchStoryCached(id: number) {
  "use cache"
  cacheLife({ stale: 60, revalidate: 60, expire: 300 })
  return await fetchStory(id)
}
