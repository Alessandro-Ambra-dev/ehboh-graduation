import { FloralCorner, Sparkle } from "@/components/decor/flowers"
import { config } from "@/config"

export function Footer() {
  return (
    <footer className="relative pt-6 pb-28 text-center md:pb-12">
      <FloralCorner className="mx-auto w-28 rotate-[-8deg]" />
      <p className="ink-accent mt-2 text-2xl">non vedo l'ora di festeggiare con voi</p>
      <p className="mt-2 font-display text-6xl text-rosso">{config.name}</p>
      <p className="mt-4 flex items-center justify-center gap-2 text-sm tracking-wide text-muted-foreground">
        <Sparkle className="size-3 text-pergamena" />
        <span>
          {config.dateLabel} · {config.venue}
        </span>
        <Sparkle className="size-3 text-verdino" />
      </p>
    </footer>
  )
}
