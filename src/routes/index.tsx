import { createFileRoute } from "@tanstack/react-router"
import config from "@/config"
import { StoriesPending, StoriesView } from "@/components/hn/hn-server"
import { loadStoryPage, storiesPageParams } from "@/lib/hn-query"

export const Route = createFileRoute("/")({
  loader: async ({ context: { queryClient } }) => {
    const { tab, num } = storiesPageParams(config.hnMenu[0], "1")
    await loadStoryPage(queryClient, tab, num)
    return { tab, num }
  },
  headers: ({ loaderData }) =>
    loaderData ? { "cache-control": config.hnPageCacheControl } : undefined,
  pendingComponent: StoriesPending,
  component: IndexPage,
})

function IndexPage() {
  const { tab, num } = Route.useLoaderData()
  return <StoriesView tab={tab} num={num} />
}
