import { createFileRoute } from "@tanstack/react-router"
import config from "@/config"

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const body = `User-agent: *
Allow: /

Sitemap: ${config.site}/sitemap.xml
`
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain",
          },
        })
      },
    },
  },
})
