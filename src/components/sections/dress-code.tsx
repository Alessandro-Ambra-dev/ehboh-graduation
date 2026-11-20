import { Footprints } from "lucide-react"
import { Flower } from "@/components/decor/flowers"
import { SparklesText } from "@/components/magic/sparkles-text"
import { Sheet } from "@/components/sheet"
import { config } from "@/config"

export function DressCode() {
  return (
    <Sheet id="dresscode" kicker="dresscode" title="Si brilla!" tone="pink" corner="left" tilt="left">
      <div className="text-center">
        <SparklesText className="px-6 py-2" count={12}>
          <span className="font-display text-7xl text-rosso sm:text-8xl">{config.dressCode}</span>
        </SparklesText>
      </div>

      <p className="ink-accent mt-6 text-center text-2xl">qualche idea</p>
      <ul className="mx-auto mt-3 max-w-sm space-y-2.5">
        {config.dressCodeIdeas.map((idea) => (
          <li key={idea} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-inchiostro">
            <svg viewBox="-40 -40 80 80" className="mt-0.5 size-5 shrink-0" aria-hidden="true">
              <Flower petals={6} />
            </svg>
            {idea}
          </li>
        ))}
      </ul>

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
