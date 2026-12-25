import { createFileRoute } from "@tanstack/react-router"
import config from "@/config"

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { site, hnMenu } = config
        const urls = [
          { loc: site, changefreq: "daily", priority: "1" },
          ...hnMenu.map(x => ({ loc: `${site}/${x}/1`, changefreq: "daily", priority: "0.8" })),
          { loc: `${site}/search`, changefreq: "monthly", priority: "0.7" },
        ]
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    url => `  <url>
    <loc>${url.loc}</loc>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`
        return new Response(body, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        })
      },
    },
  },
})
