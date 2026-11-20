import { CalendarPlus, Clock, MapPin, Navigation, CalendarHeart } from "lucide-react"
import type { ReactNode } from "react"
import { Sheet } from "@/components/sheet"
import { Button } from "@/components/ui/button"
import { config } from "@/config"
import { downloadIcs, googleCalendarUrl } from "@/lib/calendar"

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="parchment flex items-center gap-4 rounded-xl px-4 py-3.5">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-carta text-rosso shadow-sm">{icon}</span>
      <div className="min-w-0">
        <p className="ink-accent text-lg leading-none">{label}</p>
        <div className="mt-0.5 text-lg text-inchiostro">{children}</div>
      </div>
    </div>
  )
}

export function Info() {
  return (
    <Sheet id="info" kicker="tutto quello che serve" title="Dove e quando" corner="right" tilt="right">
      <div className="space-y-3">
        <Row icon={<MapPin className="size-5" />} label="dove:">
          {config.venue}
        </Row>
        <Row icon={<CalendarHeart className="size-5" />} label="quando:">
          <span className="block first-letter:uppercase">{config.dateLabel}</span>
        </Row>
        <Row icon={<Clock className="size-5" />} label="a che ora:">
          {config.timeLabel}
        </Row>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button asChild size="lg" className="h-12 rounded-full text-base">
          <a href={config.mapsUrl} target="_blank" rel="noreferrer">
            <Navigation /> Apri in Maps
          </a>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full border-rosa-fiori bg-carta text-base text-rosso hover:bg-accent hover:text-rosso"
          onClick={downloadIcs}
        >
          <CalendarPlus /> Aggiungi al calendario
        </Button>
      </div>
      <p className="mt-3 text-center text-sm text-muted-foreground">
        Usi Google Calendar?{" "}
        <a className="text-rosso underline underline-offset-4" href={googleCalendarUrl()} target="_blank" rel="noreferrer">
          Aggiungilo da qui
        </a>
      </p>
    </Sheet>
  )
}
