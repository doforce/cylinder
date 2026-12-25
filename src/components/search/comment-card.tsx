import htmlParser from "html-react-parser"
import { MoveRightIcon } from "lucide-react"
import { SiteCard } from "@/components/site-card"
import type { HNSearchHit } from "@/lib/types"
import { cn, itemURL } from "@/lib/utils"
import { TitleLink } from "@/components/links"
import { ItemFooter } from "@/components/item-footer"

export function CommentCard({
  className,
  ...item
}: {
  className?: string
} & HNSearchHit) {
  const {
    author,
    story_url,
    story_title,
    created_at_i,
    story_id,
    _highlightResult: {
      comment_text: { value: match_value },
    },
  } = item
  const ycURL = itemURL({ url: story_url, story_id })
  let comment = match_value.replace(new RegExp("<em>", "g"), `<em class="text-primary">`)

  return (
    <SiteCard className={cn("flex-col gap-2", className)}>
      <TitleLink target="_blank" href={ycURL}>
        {story_title}
      </TitleLink>
      <article className="prose w-full overflow-x-hidden leading-snug dark:prose-invert">
        {htmlParser(comment)}
      </article>
      <a
        href={ycURL}
        target="_blank"
        className="inline-flex w-fit items-center gap-1 rounded-sm px-2 py-0.5 text-sm font-medium text-primary/80 transition hover:bg-accent hover:text-primary">
        Discuss <MoveRightIcon className="size-4" />
      </a>
      <ItemFooter time={created_at_i} author={author} />
    </SiteCard>
  )
}
