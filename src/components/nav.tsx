import { Camera, Gift, MailCheck, MapPin, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const items = [
  { id: "info", label: "Info", icon: MapPin },
  { id: "dresscode", label: "Dress code", icon: Sparkles },
  { id: "conferma", label: "Conferma", icon: MailCheck },
  { id: "regali", label: "Regali", icon: Gift },
  { id: "foto", label: "Foto", icon: Camera },
]

function useActiveSection() {
  const [active, setActive] = useState<string>("")
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    for (const id of ["invito", ...items.map((i) => i.id)]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])
  return active
}

export function Nav() {
  const active = useActiveSection()

  return (
    <nav
      aria-label="Sezioni"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        "md:top-4 md:bottom-auto md:pb-0",
      )}
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between rounded-2xl border border-rosa-fiori/50 bg-carta/90 p-1.5 shadow-lg shadow-inchiostro/10 backdrop-blur-md md:max-w-xl md:rounded-full">
        {items.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <li key={id} className="flex-1">
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 text-[0.68rem] text-muted-foreground transition-colors md:flex-row md:justify-center md:gap-1.5 md:rounded-full md:text-sm",
                  isActive ? "bg-rosso text-carta" : "hover:bg-accent hover:text-rosso",
                )}
              >
                <Icon className="size-[1.15rem] md:size-4" />
                <span className="leading-tight">{label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
