import { motion, useReducedMotion } from "motion/react"
import { ChevronDown } from "lucide-react"
import { Countdown } from "@/components/countdown"
import { FloralCorner, FloralDivider, Sparkle } from "@/components/decor/flowers"
import { Button } from "@/components/ui/button"
import { config } from "@/config"

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.9, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
        }

  return (
    <section id="invito" aria-label="Invito" className="relative pt-8">
      {/* A second sheet peeking out underneath, like the layered paper of the invitation */}
      <div className="paper paper-pink absolute inset-x-3 top-12 bottom-4 rotate-[2.2deg]" aria-hidden="true" />

      <div className="paper relative -rotate-[0.8deg] px-6 pt-16 pb-10 text-center sm:px-12">
        <FloralCorner className="absolute -top-8 -left-6 w-36 sm:w-44" />
        <FloralCorner className="absolute -right-6 -bottom-8 w-32 rotate-180 sm:w-40" />

        <motion.p {...rise(0.1)} className="ink-accent text-2xl sm:text-3xl">
          invito ufficiale alla
        </motion.p>

        <motion.h1 {...rise(0.3)} className="ink-title mt-3 text-[3.4rem] sm:text-7xl">
          {config.eventTitle.split(" ").slice(0, 2).join(" ")}
          <span className="block text-[2.6rem] sm:text-6xl">{config.eventTitle.split(" ").slice(2).join(" ")}</span>
        </motion.h1>

        <motion.p {...rise(0.5)} className="ink-accent mt-1 text-2xl">
          di
        </motion.p>

        <motion.p
          {...rise(0.7)}
          className="relative mx-auto mt-1 inline-block font-display text-[5.2rem] leading-none text-rosso sm:text-[7rem]"
        >
          {config.name}
          <Sparkle className="absolute -top-1 -right-5 size-5 text-pergamena" />
          <Sparkle className="absolute bottom-3 -left-4 size-3.5 text-verdino" />
        </motion.p>

        <FloralDivider className="mt-4" />

        <motion.div {...rise(0.9)} className="mt-4 space-y-1">
          <p className="text-xl tracking-wide text-inchiostro first-letter:uppercase">{config.dateLabel}</p>
          <p className="text-sm tracking-[0.22em] text-verde uppercase">{config.venue}</p>
          <p className="text-sm tracking-[0.22em] text-verde">{config.timeLabel}</p>
        </motion.div>

        <motion.div {...rise(1.1)} className="mt-7">
          <Countdown />
        </motion.div>

        <motion.div {...rise(1.3)} className="mt-8 flex flex-col items-center gap-3">
          <Button asChild size="lg" className="h-12 rounded-full px-7 text-base shadow-md shadow-rosso/20">
            <a href="#conferma">Conferma la tua presenza</a>
          </Button>
          <a
            href="#info"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:underline"
          >
            Scopri tutti i dettagli <ChevronDown className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
