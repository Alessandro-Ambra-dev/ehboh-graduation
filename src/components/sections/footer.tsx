import { Sparkle } from "@/components/decor/flowers"
import { NerdPc } from "@/components/decor/nerd-pc"
import { SparklesText } from "@/components/magic/sparkles-text"
import { config } from "@/config"

export function Footer() {
  return (
    <footer className="relative pt-6 pb-28 text-center md:pb-12">
      <p className="ink-accent text-2xl">non vedo l'ora di festeggiare con voi</p>
      <p className="mt-2 font-display text-6xl text-rosso">{config.name}</p>
      <p className="mt-4 flex items-center justify-center gap-2 text-sm tracking-wide text-muted-foreground">
        <Sparkle className="size-3 text-pergamena" />
        <span>
          {config.dateLabel} · {config.venue}
        </span>
        <Sparkle className="size-3 text-verdino" />
      </p>

      <div className="mt-8 flex items-center justify-end gap-2 text-right">
        <NerdPc className="size-16" />
        <p className="leading-none">
          <span className="block text-sm text-inchiostro">Made by</span>
          <SparklesText count={7} className="mt-1 font-display text-[1.7rem] text-rosso">
            Ufficiale Sanders
          </SparklesText>
        </p>
      </div>
    </footer>
  )
}
