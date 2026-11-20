import { config } from "@/config"

const toUtcStamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")

const title = `${config.eventTitle} di ${config.name}`
const details = `Dress code: ${config.dressCode} ✨ ${config.ps}`

export function googleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toUtcStamp(config.start)}/${toUtcStamp(config.end)}`,
    location: config.venue,
    details: `${details}\n${config.mapsUrl}`,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

export function downloadIcs() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//festa-laurea//IT",
    "BEGIN:VEVENT",
    `UID:festa-laurea-${toUtcStamp(config.start)}@elisotta`,
    `DTSTAMP:${toUtcStamp(new Date().toISOString())}`,
    `DTSTART:${toUtcStamp(config.start)}`,
    `DTEND:${toUtcStamp(config.end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${config.venue}`,
    `DESCRIPTION:${details.replace(/,/g, "\\,")}\\n${config.mapsUrl}`,
    `URL:${config.mapsUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n")

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }))
  const a = document.createElement("a")
  a.href = url
  a.download = "festa-laurea-elisotta.ics"
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
