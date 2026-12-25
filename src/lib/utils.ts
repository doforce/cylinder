import type { DatePreset } from "@/config"
import { add, format, isValid, parse, startOfDay, sub, type Duration } from "date-fns"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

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

export function formatDateTime(seconds: number) {
  return format(new Date(toMs(seconds)), "MMM dd, yyyy HH:mm")
}

export function toTimestamp(date: Date | string) {
  return new Date(date).getTime() / 1000
}

export function endOfDayTimestamp(date: Date | string) {
  return toTimestamp(add(new Date(date), { days: 1 }))
}

export function displayDate(date: Date) {
  // Jan 20, 2022
  return format(date, "MMM dd, yyyy")
}

export function formatDay(date: Date) {
  return format(date, "yyyy-MM-dd")
}

export function parseDay(value?: string) {
  if (!value) return
  const date = parse(value, "yyyy-MM-dd", new Date())
  if (!isValid(date) || format(date, "yyyy-MM-dd") !== value) return
  return date
}

function presetDuration({ count, unit }: DatePreset): Duration {
  switch (unit) {
    case "month":
      return { months: count }
    case "year":
      return { years: count }
    case "day":
    default:
      return { days: count }
  }
}

export function dateFromPreset(preset: DatePreset, convertStart?: boolean) {
  const diff = sub(new Date(), presetDuration(preset))
  if (convertStart) return startOfDay(diff)
  return diff
}
