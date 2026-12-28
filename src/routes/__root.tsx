import type { QueryClient } from "@tanstack/react-query"
import { HeadContent, Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import type { ReactNode } from "react"
import config from "@/config"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { NotFound } from "@/components/not-found"
import { LazyToaster } from "@/components/toaster"
import { ThemeProvider } from "@/components/theme-provider"

const {
  meta: { title, description, keywords },
  textName,
  site,
} = config

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords.join(", ") },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:site_name", content: textName },
      { property: "og:url", content: site },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <HeadContent />
      <main className="flex min-h-screen flex-col gap-2">
        <Header />
        <div className="flex flex-1 flex-col items-center px-2 py-2 md:px-12 md:py-6">
          {children}
        </div>
        <Footer />
        <LazyToaster />
      </main>
    </ThemeProvider>
  )
}
