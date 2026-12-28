import { AlertCircleIcon } from "lucide-react"
import config from "@/config"
import { Button } from "@/components/ui/button"

export function LoadError({ onRetry, className }: { onRetry: () => void; className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <AlertCircleIcon className="size-5 stroke-destructive" />
        <span className="text-sm font-medium">{config.loadError.message}</span>
      </div>
      <div className="mt-2 flex justify-center">
        <Button variant="outline" size="sm" onClick={onRetry}>
          {config.loadError.retry}
        </Button>
      </div>
    </div>
  )
}
