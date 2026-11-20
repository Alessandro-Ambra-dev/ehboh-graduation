import { Footprints } from "lucide-react"
import { Sparkle } from "@/components/decor/flowers"
import { SparklesText } from "@/components/magic/sparkles-text"
import { Sheet } from "@/components/sheet"
import { config } from "@/config"

export function DressCode() {
  return (
    <Sheet id="dresscode" kicker="dresscode*" title="Si brilla!" tone="pink" corner="left" tilt="left">
      <div className="text-center">
        <SparklesText className="px-6 py-2" count={12}>
          <span className="font-display text-7xl text-rosso sm:text-8xl">{config.dressCode}</span>
        </SparklesText>

        <p className="mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed text-inchiostro/90">
          <span className="text-rosso">*</span>
          {config.dressCodeNote}
        </p>
        <p className="mt-4 inline-flex items-center gap-2 text-lg text-rosso">
          {config.dressCodeShine}
          <Sparkle className="size-4 text-pergamena" />
        </p>
      </div>

      <div className="parchment mt-7 flex items-start gap-3 rounded-xl bg-carta/60 px-4 py-4">
        <Footprints className="mt-1 size-5 shrink-0 text-verde" />
        <p className="text-[0.95rem] leading-relaxed text-inchiostro">
          <span className="ink-accent mr-1 text-xl">PS:</span>
          {config.ps.charAt(0).toLowerCase() + config.ps.slice(1)}
        </p>
      </div>
    </Sheet>
  )
}
