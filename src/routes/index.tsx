import { createFileRoute } from "@tanstack/react-router"
import config from "@/config"
import { StoriesPending, StoriesView } from "@/components/hn/hn-server"
import { loadStoriesPage } from "@/lib/hn-query"

export const Route = createFileRoute("/")({
  loader: ({ context: { queryClient } }) => loadStoriesPage(queryClient, config.hnMenu[0], "1"),
  pendingComponent: StoriesPending,
  component: IndexPage,
})

function IndexPage() {
  const data = Route.useLoaderData()
  return <StoriesView data={data} />
}
