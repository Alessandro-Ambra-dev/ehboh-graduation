import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

type BlurFadeProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/** Adapted from Magic UI's BlurFade: reveals content once it scrolls into view. */
export function BlurFade({ children, className, delay = 0, y = 14 }: BlurFadeProps) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  )
}
