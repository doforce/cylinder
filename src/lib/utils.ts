import type { DatePreset } from "@/config"

export { cn } from "cn"

export function getHNbase(url?: string) {
  const u = new URL(url || "https://news.ycombinator.com")
  return { href: `${u.protocol}//${u.hostname}`, host: u.hostname }
}

export function ycombinatorItem(id: number) {
  return `https://news.ycombinator.com/item?id=${id}`
}

export function itemURL({ url, story_id }: { url?: string; story_id: number }) {
  return url ? url : ycombinatorItem(story_id)
}

export function toMs(seconds: number) {
  return seconds.toString().length === 10 ? seconds * 1000 : seconds
}

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

function pad(value: number, length = 2) {
  return String(value).padStart(length, "0")
}

export function formatDateTime(seconds: number) {
  const date = new Date(toMs(seconds))
  return `${monthNames[date.getMonth()]} ${pad(date.getDate())}, ${pad(date.getFullYear(), 4)} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function toTimestamp(date: Date | string) {
  return new Date(date).getTime() / 1000
}

export function endOfDayTimestamp(date: Date | string) {
  const next = new Date(date)
  next.setDate(next.getDate() + 1)
  return toTimestamp(next)
}

export function displayDate(date: Date) {
  // Jan 20, 2022
  return `${monthNames[date.getMonth()]} ${pad(date.getDate())}, ${pad(date.getFullYear(), 4)}`
}

export function formatDay(date: Date) {
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseDay(value?: string) {
  if (!value) return
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return
  const year = Number(match[1])
  const month = Number(match[2]) - 1
  const day = Number(match[3])
  if (year < 1) return
  const date = new Date(0)
  date.setHours(0, 0, 0, 0)
  date.setFullYear(year, month, day)
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
    return
  }
  return date
}

function addMonths(date: Date, amount: number) {
  const result = new Date(date.getTime())
  if (Number.isNaN(amount)) return new Date(Number.NaN)
  if (!amount) return result
  const dayOfMonth = result.getDate()
  const endOfDesiredMonth = new Date(result.getTime())
  endOfDesiredMonth.setMonth(result.getMonth() + amount + 1, 0)
  if (dayOfMonth >= endOfDesiredMonth.getDate()) return endOfDesiredMonth
  result.setFullYear(endOfDesiredMonth.getFullYear(), endOfDesiredMonth.getMonth(), dayOfMonth)
  return result
}

export function dateFromPreset(preset: DatePreset, convertStart?: boolean) {
  const now = new Date()
  let date: Date
  if (preset.unit === "month") {
    date = addMonths(now, -preset.count)
  } else if (preset.unit === "year") {
    date = addMonths(now, -preset.count * 12)
  } else {
    date = new Date(now.getTime())
    date.setDate(date.getDate() - preset.count)
  }
  if (convertStart) date.setHours(0, 0, 0, 0)
  return date
}
