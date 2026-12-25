import { CopyIcon } from "lucide-react"
import config from "@/config"
import { Button } from "@/components/ui/button"
import { requestToaster } from "@/components/toaster"

const { label, success, error } = config.copy

export function CopyButton({ value, className }: { value: string; className?: string }) {
  async function copy() {
    requestToaster()
    const { toast } = await import("sonner")
    try {
      await navigator.clipboard.writeText(value)
      toast.success(success)
    } catch {
      toast.error(error)
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      aria-label={label}
      title={label}
      onClick={() => void copy()}
      className={`shrink-0 cursor-pointer text-muted-foreground ${className ?? ""}`}>
      <CopyIcon />
    </Button>
  )
}
