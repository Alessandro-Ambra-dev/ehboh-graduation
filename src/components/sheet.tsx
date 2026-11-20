import type { ReactNode } from "react"
import { FloralCorner, FloralDivider } from "@/components/decor/flowers"
import { BlurFade } from "@/components/magic/blur-fade"
import { cn } from "@/lib/utils"

type SheetProps = {
  id: string
  kicker?: string
  title: string
  children: ReactNode
  tone?: "white" | "pink" | "green"
  tilt?: "left" | "right" | "none"
  corner?: "left" | "right"
  className?: string
}

/** A section rendered as a sheet of paper laid on the parchment, like the invitation. */
export function Sheet({ id, kicker, title, children, tone = "white", tilt = "none", corner, className }: SheetProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
      <BlurFade>
        <div
          className={cn(
            "paper px-6 pt-10 pb-9 sm:px-10",
            tone === "pink" && "paper-pink",
            tone === "green" && "paper-green",
            tilt === "left" && "-rotate-[0.6deg]",
            tilt === "right" && "rotate-[0.6deg]",
            className,
          )}
        >
          {corner && (
            <FloralCorner
              className={cn(
                "absolute -top-6 w-28 opacity-95 sm:w-36",
                corner === "left" ? "-left-5" : "-right-5 -scale-x-100",
              )}
            />
          )}
          <header className="mb-6 text-center">
            {kicker && <p className="ink-accent text-2xl">{kicker}</p>}
            <h2 id={`${id}-title`} className="ink-title mt-1 text-5xl sm:text-6xl">
              {title}
            </h2>
            <FloralDivider className="mt-3" />
          </header>
          {children}
        </div>
      </BlurFade>
    </section>
  )
}
