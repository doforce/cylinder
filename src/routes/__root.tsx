import type { QueryClient } from "@tanstack/react-query"
import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from "@tanstack/react-router"
import type { ReactNode } from "react"
import config from "@/config"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { NotFound } from "@/components/not-found"
import { LazyToaster } from "@/components/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import appCss from "@/styles/globals.css?url"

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
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords.join(", ") },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:site_name", content: textName },
      { property: "og:url", content: site },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/icon.svg" },
      { rel: "stylesheet", href: appCss },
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="max-w-full">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <main className="flex min-h-screen flex-col gap-2">
            <Header />
            <div className="flex flex-1 flex-col items-center px-2 py-2 md:px-12 md:py-6">
              {children}
            </div>
            <Footer />
            <LazyToaster />
          </main>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
