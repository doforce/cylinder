import { Calendar } from "@/components/ui/calendar"
import { PopoverContent } from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import config, { type DatePreset } from "@/config"
import { dateFromPreset } from "@/lib/utils"

function presetKey(preset: DatePreset) {
  return `${preset.count}_${preset.unit}`
}

export function DatePickContent({ date, setDate }: { date?: Date; setDate: (s?: Date) => void }) {
  return (
    <PopoverContent className="w-auto p-2" align="start" collisionStrategy="shift">
      <Select
        onValueChange={key => {
          const preset = config.datePresets.find(p => presetKey(p) === key)
          if (preset) setDate(dateFromPreset(preset, true))
        }}>
        <SelectTrigger>
          <SelectValue placeholder="Select Preset" />
        </SelectTrigger>
        <SelectContent position="popper" collisionStrategy="shift">
          {config.datePresets.map(preset => (
            <SelectItem key={presetKey(preset)} value={presetKey(preset)}>
              {preset.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Calendar mode="single" selected={date} onSelect={setDate} autoFocus />
    </PopoverContent>
  )
}
