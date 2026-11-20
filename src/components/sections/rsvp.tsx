import { AnimatePresence, motion } from "motion/react"
import { Check, Loader2, MessageCircle, Minus, PartyPopper, Plus, Send, X } from "lucide-react"
import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { Sparkle } from "@/components/decor/flowers"
import { Sheet } from "@/components/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { config, whatsappLink } from "@/config"
import { isDemoMode, sendRsvp, type RsvpData } from "@/lib/rsvp"
import { cn } from "@/lib/utils"

const STORAGE_KEY = "rsvp-elisotta"
const MAX_KIDS = 6

type Saved = { nome: string; presenza: "si" | "no" }

function loadSaved(): Saved | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Saved) : null
  } catch {
    return null
  }
}

const fieldClass = "h-12 rounded-xl border-rosa-fiori/70 bg-carta/80 px-4 text-base md:text-base"

export function Rsvp() {
  const [saved, setSaved] = useState<Saved | null>(loadSaved)
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle")
  const [nameError, setNameError] = useState(false)
  const [allergieError, setAllergieError] = useState(false)
  const [data, setData] = useState<RsvpData>({
    nome: "",
    presenza: "si",
    bambini: 0,
    allergie: "",
    messaggio: "",
    website: "",
  })

  const set = <K extends keyof RsvpData>(key: K, value: RsvpData[K]) => setData((d) => ({ ...d, [key]: value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (data.nome.trim().length < 2) {
      setNameError(true)
      document.getElementById("rsvp-nome")?.focus()
      return
    }
    if (data.presenza === "si" && !data.allergie.trim()) {
      setAllergieError(true)
      document.getElementById("rsvp-allergie")?.focus()
      return
    }
    setStatus("sending")
    try {
      await sendRsvp(data)
      const s: Saved = { nome: data.nome.trim(), presenza: data.presenza }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
      setSaved(s)
      setStatus("idle")
      requestAnimationFrame(() => document.getElementById("conferma")?.scrollIntoView({ block: "start" }))
      if (isDemoMode) toast.info("Modalità demo: la risposta non è stata salvata")
    } catch {
      setStatus("error")
    }
  }

  const wa = whatsappLink(`Ciao ${config.name}! Ti scrivo per la festa di laurea del 5 dicembre`)

  return (
    <Sheet id="conferma" kicker="ci sarai?" title="Conferma la presenza" corner="left">
      <AnimatePresence mode="wait" initial={false}>
        {saved ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="py-4 text-center"
            role="status"
          >
            <div className="relative mx-auto grid size-20 place-items-center rounded-full bg-rosso text-carta shadow-lg shadow-rosso/25">
              {saved.presenza === "si" ? <PartyPopper className="size-9" /> : <Check className="size-9" />}
              <Sparkle className="absolute -top-2 -right-1 size-5 text-pergamena" />
              <Sparkle className="absolute -bottom-1 -left-2 size-4 text-verdino" />
            </div>
            <p className="ink-title mt-5 text-5xl">Grazie, {saved.nome.split(" ")[0]}!</p>
            <p className="mx-auto mt-3 max-w-sm leading-relaxed text-inchiostro">
              {saved.presenza === "si"
                ? "Ho ricevuto la tua conferma: ci vediamo a Villa Colombo, e ricordati un tocco di glitter!"
                : "Mi dispiace che non riesci a esserci, grazie per avermelo fatto sapere. Ti penserò mentre ballo!"}
            </p>
            {isDemoMode && (
              <p className="mx-auto mt-4 max-w-sm rounded-lg bg-accent/70 px-3 py-2 text-xs text-muted-foreground">
                Il sito è in modalità demo: questa risposta non è stata salvata.
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY)
                setSaved(null)
              }}
              className="mt-6 text-sm text-rosso underline underline-offset-4"
            >
              Devi cambiare qualcosa? Invia una nuova risposta
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            className="space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="rsvp-nome" className="block text-base leading-snug text-inchiostro">
                Nome e cognome
              </Label>
              <Input
                id="rsvp-nome"
                autoComplete="name"
                placeholder="Come ti chiami?"
                value={data.nome}
                maxLength={80}
                aria-invalid={nameError || undefined}
                aria-describedby={nameError ? "rsvp-nome-err" : undefined}
                onChange={(e) => {
                  set("nome", e.target.value)
                  if (nameError) setNameError(false)
                }}
                className={fieldClass}
              />
              {nameError && (
                <p id="rsvp-nome-err" className="text-sm text-rosso">
                  Scrivi il tuo nome, così so chi sei
                </p>
              )}
            </div>

            <fieldset className="space-y-2">
              <legend className="mb-2 text-base text-inchiostro">Ci sarai?</legend>
              <RadioGroup
                value={data.presenza}
                onValueChange={(v) => set("presenza", v as RsvpData["presenza"])}
                className="grid grid-cols-2 gap-3"
              >
                {[
                  { value: "si", label: "Sì", icon: PartyPopper },
                  { value: "no", label: "Non posso", icon: X },
                ].map(({ value, label, icon: Icon }) => (
                  <Label
                    key={value}
                    htmlFor={`presenza-${value}`}
                    className={cn(
                      "flex h-auto cursor-pointer flex-col items-center gap-2 rounded-xl border-2 px-3 py-4 text-base transition-all",
                      data.presenza === value
                        ? "border-rosso bg-rosso/5 text-rosso shadow-sm"
                        : "border-rosa-fiori/50 bg-carta/60 text-muted-foreground",
                    )}
                  >
                    <RadioGroupItem id={`presenza-${value}`} value={value} className="sr-only" />
                    <Icon className="size-6" />
                    {label}
                  </Label>
                ))}
              </RadioGroup>
            </fieldset>

            <AnimatePresence initial={false}>
              {data.presenza === "si" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-6 overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-base text-inchiostro" id="bambini-label">
                        Porti bambini con te?
                      </p>
                      <p className="text-xs text-muted-foreground">Se sì, quanti</p>
                    </div>
                    <div className="flex items-center gap-3" role="group" aria-labelledby="bambini-label">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-lg"
                        className="rounded-full border-rosa-fiori bg-carta text-rosso"
                        onClick={() => set("bambini", Math.max(0, data.bambini - 1))}
                        disabled={data.bambini <= 0}
                        aria-label="Un bambino in meno"
                      >
                        <Minus />
                      </Button>
                      <span className="w-6 text-center text-2xl text-rosso tabular-nums" aria-live="polite">
                        {data.bambini}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-lg"
                        className="rounded-full border-rosa-fiori bg-carta text-rosso"
                        onClick={() => set("bambini", Math.min(MAX_KIDS, data.bambini + 1))}
                        disabled={data.bambini >= MAX_KIDS}
                        aria-label="Un bambino in più"
                      >
                        <Plus />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rsvp-allergie" className="block text-base leading-snug text-inchiostro">
                      Allergie o intolleranze
                      <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
                        (se non ne hai, scrivi «no» o «nessuna»)
                      </span>
                    </Label>
                    <Input
                      id="rsvp-allergie"
                      placeholder="Es. senza glutine, vegetariano…"
                      value={data.allergie}
                      maxLength={200}
                      aria-invalid={allergieError || undefined}
                      aria-describedby={allergieError ? "rsvp-allergie-err" : undefined}
                      onChange={(e) => {
                        set("allergie", e.target.value)
                        if (allergieError) setAllergieError(false)
                      }}
                      className={fieldClass}
                    />
                    {allergieError && (
                      <p id="rsvp-allergie-err" className="text-sm text-rosso">
                        Scrivi le allergie oppure «no» / «nessuna»
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <Label htmlFor="rsvp-msg" className="block text-base leading-snug text-inchiostro">
                Un messaggio per {config.name} <span className="text-muted-foreground">(facoltativo)</span>
              </Label>
              <Textarea
                id="rsvp-msg"
                placeholder="Due parole, un augurio, una canzone da mettere…"
                value={data.messaggio}
                maxLength={500}
                onChange={(e) => set("messaggio", e.target.value)}
                className="min-h-24 rounded-xl border-rosa-fiori/70 bg-carta/80 px-4 py-3 text-base md:text-base"
              />
            </div>

            {/* Honeypot: hidden from people, filled in by spam bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={data.website}
              onChange={(e) => set("website", e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              aria-hidden="true"
            />

            {status === "error" && (
              <p role="alert" className="rounded-lg bg-rosso/10 px-4 py-3 text-sm text-rosso">
                Non sono riuscita a ricevere la risposta. Controlla la connessione e riprova
                {wa ? ", oppure scrivimi su WhatsApp." : "."}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={status === "sending"}
              className="h-13 w-full rounded-full text-base shadow-md shadow-rosso/20"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="animate-spin" /> Invio in corso…
                </>
              ) : (
                <>
                  <Send /> Invia la risposta
                </>
              )}
            </Button>

            {wa && (
              <p className="text-center text-sm text-muted-foreground">
                oppure{" "}
                <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-verde underline underline-offset-4">
                  <MessageCircle className="size-4" /> scrivimi su WhatsApp
                </a>
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </Sheet>
  )
}
