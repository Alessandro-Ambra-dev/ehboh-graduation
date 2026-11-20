import { useEffect, useState } from "react"
import { config } from "@/config"

function diff(target: number, now: number) {
  const s = Math.max(0, Math.floor((target - now) / 1000))
  return { giorni: Math.floor(s / 86400), ore: Math.floor((s % 86400) / 3600), minuti: Math.floor((s % 3600) / 60) }
}

export function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(t)
  }, [])

  const start = new Date(config.start).getTime()
  const end = new Date(config.end).getTime()

  if (now >= end) {
    return <p className="ink-accent text-2xl text-rosso">Grazie di cuore a tutti!</p>
  }
  if (now >= start) {
    return <p className="ink-accent text-2xl text-rosso">La festa è iniziata, vi aspetto!</p>
  }

  const left = diff(start, now)
  return (
    <div className="flex items-stretch justify-center gap-2.5" role="timer" aria-label="Tempo mancante alla festa">
      {Object.entries(left).map(([label, value]) => (
        <div key={label} className="parchment flex min-w-[4.6rem] flex-col items-center rounded-lg px-3 py-2">
          <span className="text-2xl text-rosso tabular-nums">{String(value).padStart(2, "0")}</span>
          <span className="text-[0.68rem] tracking-[0.18em] text-muted-foreground uppercase">{label}</span>
        </div>
      ))}
    </div>
  )
}
