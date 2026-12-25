import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import config from "@/config"
import { DatePick } from "@/components/date-pick"

export interface FilterState {
  sort: string
  tags: string
  from?: Date
  to?: Date
}

export interface FilterPatch {
  sort?: string
  tags?: string
  from?: Date
  to?: Date
}

export function HNFilter({
  state,
  onChange,
}: {
  state: FilterState
  onChange: (patch: FilterPatch) => void
}) {
  return (
    <div className="flex w-full flex-wrap gap-1">
      <Select value={state.sort} onValueChange={v => onChange({ sort: v })}>
        <SelectTrigger className="w-32 hover:bg-accent hover:text-accent-foreground md:h-9">
          <SelectValue placeholder={config.search.sortPlaceholder} />
        </SelectTrigger>
        <SelectContent>
          {config.hnSort.map(s => (
            <SelectItem value={s.key} key={s.key}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={state.tags} onValueChange={v => onChange({ tags: v })}>
        <SelectTrigger className="w-32 hover:bg-accent hover:text-accent-foreground md:h-9">
          <SelectValue placeholder={config.search.tagsPlaceholder} />
        </SelectTrigger>
        <SelectContent>
          {config.hnTags.map(s => (
            <SelectItem value={s.key} key={s.key}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <DatePick className="w-40" setDate={date => onChange({ from: date })} date={state.from}>
        {config.search.fromDate}
      </DatePick>
      <DatePick className="w-40" setDate={date => onChange({ to: date })} date={state.to}>
        {config.search.toDate}
      </DatePick>
    </div>
  )
}
