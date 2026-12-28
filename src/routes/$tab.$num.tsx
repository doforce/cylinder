import { createFileRoute } from "@tanstack/react-router"
import config from "@/config"
import { StoriesPending, StoriesView } from "@/components/hn/hn-stories"
import { prefetchStoryPage, storiesPageParams } from "@/lib/hn-query"

const { tabLabel, textName, site } = config

export const Route = createFileRoute("/$tab/$num")({
  loader: ({ params, context: { queryClient } }) => {
    const { tab, num } = storiesPageParams(params.tab, params.num)
    prefetchStoryPage(queryClient, tab, num)
    return { tab, num }
  },
  head: ({ params }) => ({
    meta: [
      {
        title: `${tabLabel(params.tab)} stories - ${textName}`,
      },
      { property: "og:site_name", content: textName },
      { property: "og:url", content: `${site}/${params.tab}/${params.num}` },
    ],
  }),
  pendingComponent: StoriesPending,
  component: StoriesPage,
})

function StoriesPage() {
  const { tab, num } = Route.useLoaderData()
  return <StoriesView tab={tab} num={num} />
}
