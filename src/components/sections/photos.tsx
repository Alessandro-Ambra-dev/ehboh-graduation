import { Camera, Copy, ImagePlus, Images, Upload } from "lucide-react"
import { toast } from "sonner"
import { Sheet } from "@/components/sheet"
import { Button } from "@/components/ui/button"
import { config } from "@/config"

const steps = [
  { icon: Camera, text: "Scatta foto e video durante la festa (o raccoglili subito dopo)." },
  { icon: Upload, text: "Tocca «Carica le tue foto»: si apre la cartella condivisa su Google Drive." },
  { icon: ImagePlus, text: "Premi «+» o «Nuovo», poi «Carica» e scegli gli scatti dalla galleria." },
]

export function Photos() {
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(config.photosUrl)
      toast.success("Link della cartella copiato")
    } catch {
      toast.error("Non sono riuscita a copiare il link, aprilo dal pulsante qui sopra")
    }
  }

  return (
    <Sheet id="foto" kicker="i vostri scatti" title="Album della festa" corner="left" tilt="left">
      <p className="text-center text-[0.98rem] leading-relaxed text-inchiostro">
        Voglio vedere la festa con i vostri occhi! Caricate qui le foto e i video, anche quelli venuti storti: sono i
        più belli.
      </p>

      <ol className="mt-6 space-y-3">
        {steps.map(({ icon: Icon, text }) => (
          <li key={text} className="parchment flex items-start gap-3 rounded-xl px-4 py-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-rosso" />
            <p className="text-[0.95rem] text-inchiostro">{text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-7 grid gap-3">
        <Button asChild size="lg" className="h-12 rounded-full text-base">
          <a href={config.photosUrl} target="_blank" rel="noreferrer">
            <Upload /> Carica le tue foto
          </a>
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-rosa-fiori bg-carta text-rosso hover:bg-accent hover:text-rosso"
          >
            <a href={config.photosUrl} target="_blank" rel="noreferrer">
              <Images /> Guarda l'album
            </a>
          </Button>
          <Button
            variant="outline"
            className="h-11 rounded-full border-rosa-fiori bg-carta text-rosso hover:bg-accent hover:text-rosso"
            onClick={copyLink}
          >
            <Copy /> Copia link
          </Button>
        </div>
      </div>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
        Per caricare serve un account Google. Dal telefono è più comodo con l'app Google Drive.
      </p>
    </Sheet>
  )
}
