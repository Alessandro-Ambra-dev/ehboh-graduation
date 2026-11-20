import { cn } from "@/lib/utils"

const PETAL = "M0 0 C -11 -10 -12 -28 0 -38 C 12 -28 11 -10 0 0 Z"
const LEAF = "M0 0 C 8 -10 22 -14 36 -10 C 24 -2 12 2 0 0 Z"

type FlowerProps = {
  x?: number
  y?: number
  scale?: number
  rotate?: number
  petals?: number
  outer?: string
  inner?: string
  center?: string
}

export function Flower({
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
  petals = 7,
  outer = "#D19377",
  inner = "#E39278",
  center = "#9D000B",
}: FlowerProps) {
  const step = 360 / petals
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {Array.from({ length: petals }, (_, i) => (
        <path
          key={`o${i}`}
          d={PETAL}
          fill={outer}
          stroke="#9D000B"
          strokeOpacity={0.18}
          strokeWidth={0.8}
          transform={`rotate(${i * step})`}
        />
      ))}
      {Array.from({ length: petals }, (_, i) => (
        <path
          key={`i${i}`}
          d={PETAL}
          fill={inner}
          opacity={0.9}
          transform={`rotate(${i * step + step / 2}) scale(0.62)`}
        />
      ))}
      <circle r={6.5} fill={center} opacity={0.85} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return <circle key={`d${i}`} cx={Math.cos(a) * 9} cy={Math.sin(a) * 9} r={1.3} fill="#778C4F" />
      })}
    </g>
  )
}

export function Bud({ x = 0, y = 0, rotate = 0, scale = 1, color = "#E39278" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C -2 10 -1 22 0 30" stroke="#778C4F" strokeWidth={1.6} fill="none" />
      <path d="M0 0 C -9 -6 -8 -20 0 -24 C 8 -20 9 -6 0 0 Z" fill={color} />
      <path d="M0 2 C -6 -2 -7 -10 -4 -14 M0 2 C 6 -2 7 -10 4 -14" stroke="#778C4F" strokeWidth={1.4} fill="none" />
    </g>
  )
}

export function Leaf({ x = 0, y = 0, rotate = 0, scale = 1, color = "#778C4F" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d={LEAF} fill={color} />
      <path d="M2 -0.5 C 12 -4 22 -7 32 -9.5" stroke="#FDF6EC" strokeOpacity={0.5} strokeWidth={0.8} fill="none" />
    </g>
  )
}

export function Sprig({ x = 0, y = 0, rotate = 0, scale = 1, color = "#9EA970" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C 20 -6 40 -8 70 -4" stroke="#778C4F" strokeWidth={1.4} fill="none" />
      {[10, 24, 38, 52].map((px, i) => (
        <g key={px}>
          <Leaf x={px} y={-2 - i * 0.6} rotate={-40} scale={0.42} color={color} />
          <Leaf x={px + 4} y={-1 - i * 0.6} rotate={30} scale={0.38} color={i % 2 ? "#778C4F" : color} />
        </g>
      ))}
    </g>
  )
}

/** Bouquet sitting in the top-left corner; mirror it with CSS for other corners. */
export function FloralCorner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 200" className={cn("pointer-events-none select-none", className)} aria-hidden="true">
      <Sprig x={10} y={120} rotate={-28} scale={1.5} />
      <Sprig x={60} y={30} rotate={12} scale={1.4} color="#778C4F" />
      <Leaf x={70} y={95} rotate={20} scale={1.3} />
      <Leaf x={40} y={70} rotate={-70} scale={1.2} color="#9EA970" />
      <Leaf x={110} y={60} rotate={-10} scale={1.1} color="#9EA970" />
      <Bud x={150} y={44} rotate={70} scale={1.1} />
      <Bud x={30} y={150} rotate={-160} scale={1} color="#D19377" />
      <Flower x={58} y={62} scale={1.05} rotate={10} />
      <Flower x={112} y={34} scale={0.62} rotate={-15} outer="#E39278" inner="#F3C2AE" petals={6} />
      <Flower x={30} y={118} scale={0.55} rotate={20} outer="#E39278" inner="#F3C2AE" petals={6} />
    </svg>
  )
}

export function FloralDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 40" className={cn("pointer-events-none mx-auto h-8 w-56 select-none", className)} aria-hidden="true">
      <Sprig x={112} y={22} rotate={180} scale={1.3} />
      <Sprig x={128} y={22} rotate={0} scale={1.3} />
      <Flower x={120} y={20} scale={0.42} />
    </svg>
  )
}

export function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 0 C 13 8 16 11 24 12 C 16 13 13 16 12 24 C 11 16 8 13 0 12 C 8 11 11 8 12 0 Z" fill="currentColor" />
    </svg>
  )
}
