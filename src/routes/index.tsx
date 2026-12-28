import { createFileRoute } from "@tanstack/react-router"
import config from "@/config"
import { StoriesPending, StoriesView } from "@/components/hn/hn-stories"
import { prefetchStoryPage, storiesPageParams } from "@/lib/hn-query"

export const Route = createFileRoute("/")({
  loader: ({ context: { queryClient } }) => {
    const { tab, num } = storiesPageParams(config.hnMenu[0], "1")
    prefetchStoryPage(queryClient, tab, num)
    return { tab, num }
  },
  pendingComponent: StoriesPending,
  component: IndexPage,
})

function IndexPage() {
  const { tab, num } = Route.useLoaderData()
  return <StoriesView tab={tab} num={num} />
}
