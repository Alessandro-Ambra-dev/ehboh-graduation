import { ExternalLink, Gift, HeartHandshake, ListChecks } from "lucide-react"
import { Sheet } from "@/components/sheet"
import { Button } from "@/components/ui/button"
import { config } from "@/config"

const steps = [
  { icon: ListChecks, text: "Apri la lista e scegli quello che ti ispira di più." },
  { icon: HeartHandshake, text: "Segnalo come prenotato su Giftful, così nessuno fa doppioni." },
  { icon: Gift, text: "Portalo alla festa o fammelo avere quando vuoi." },
]

export function Gifts() {
  return (
    <Sheet id="regali" kicker="un pensiero" title="Lista desideri" tone="green" corner="right" tilt="right">
      <p className="text-center text-[0.98rem] leading-relaxed text-inchiostro">
        Il regalo più bello è avervi lì con me a festeggiare. Se però volete farmi un pensiero, ho raccolto qualche
        idea e spunto in una lista.
      </p>



      <p className="mt-6 text-center text-[0.98rem] leading-relaxed text-inchiostro">
        Se voleste usarla, trovate di seguito le istruzioni.
      </p>

      <p className="mt-4 text-center text-[0.98rem] leading-relaxed text-inchiostro">
        In più, penso che quest'app possa essere utile se volete usarla per voi.
      </p>

      <ol className="mt-4 space-y-3">
        {steps.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-verde text-carta">
              <Icon className="size-4" />
            </span>
            <p className="pt-1.5 text-[0.95rem] leading-relaxed text-inchiostro">{text}</p>
          </li>
        ))}
      </ol>

      <Button asChild size="lg" className="mt-7 h-12 w-full rounded-full bg-verde text-base hover:bg-verde/85">
        <a href={config.giftsUrl} target="_blank" rel="noreferrer">
          <Gift /> Apri la lista desideri <ExternalLink className="opacity-70" />
        </a>
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">La lista si apre su giftful.com</p>
    </Sheet>
  )
}
