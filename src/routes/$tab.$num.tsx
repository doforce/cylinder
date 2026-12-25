import { createFileRoute } from "@tanstack/react-router"
import config from "@/config"
import { StoriesPending, StoriesView } from "@/components/hn/hn-server"
import { loadStoriesPage } from "@/lib/hn-query"

const { tabLabel, textName, site } = config

export const Route = createFileRoute("/$tab/$num")({
  loader: ({ params, context: { queryClient } }) =>
    loadStoriesPage(queryClient, params.tab, params.num),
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
  const data = Route.useLoaderData()
  return <StoriesView data={data} />
}
