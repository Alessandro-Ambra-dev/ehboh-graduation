import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useState, type ReactNode } from "react"
import { Sparkle } from "@/components/decor/flowers"
import { cn } from "@/lib/utils"

const COLORS = ["#9D000B", "#E39278", "#D19377", "#9EA970", "#E8C27A"]

type Spark = { id: number; x: number; y: number; size: number; color: string; delay: number }

function makeSpark(id: number): Spark {
  return {
    id,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 8 + Math.random() * 12,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    delay: Math.random() * 0.6,
  }
}

/** Adapted from Magic UI's SparklesText, tuned to the invitation palette. */
export function SparklesText({
  children,
  className,
  count = 10,
}: {
  children: ReactNode
  className?: string
  count?: number
}) {
  const reduce = useReducedMotion()
  const [sparks, setSparks] = useState<Spark[]>(() => Array.from({ length: count }, (_, i) => makeSpark(i)))

  useEffect(() => {
    if (reduce) return
    let next = count
    const timer = setInterval(() => {
      setSparks((prev) => {
        const copy = [...prev]
        copy[Math.floor(Math.random() * copy.length)] = makeSpark(next++)
        return copy
      })
    }, 380)
    return () => clearInterval(timer)
  }, [count, reduce])

  return (
    <span className={cn("relative inline-block", className)}>
      <AnimatePresence>
        {sparks.map((s) => (
          <motion.span
            key={s.id}
            className="pointer-events-none absolute"
            style={{ left: `${s.x}%`, top: `${s.y}%`, color: s.color }}
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={reduce ? { opacity: 0.8, scale: 0.8 } : { opacity: [0, 1, 0], scale: [0, 1, 0], rotate: [0, 90] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, delay: s.delay, ease: "easeInOut" }}
          >
            <Sparkle className="-translate-x-1/2 -translate-y-1/2" style={{ width: s.size, height: s.size }} />
          </motion.span>
        ))}
      </AnimatePresence>
      <span className="relative">{children}</span>
    </span>
  )
}
