import type { SVGProps } from "react"

/** Korpa koja se iscrta pri učitavanju (isti ritam kao AccountIcon: telo 0.4s, pa točkići 0.4s). */
export function ShoppingCartIcon({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path pathLength={1} strokeDasharray="1" strokeDashoffset="1" d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12">
          <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.4s" values="1;0" />
        </path>
        <circle pathLength={1} strokeDasharray="1" strokeDashoffset="1" cx="8" cy="21" r="1">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.4s" dur="0.4s" values="1;0" />
        </circle>
        <circle pathLength={1} strokeDasharray="1" strokeDashoffset="1" cx="19" cy="21" r="1">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.4s" dur="0.4s" values="1;0" />
        </circle>
      </g>
    </svg>
  )
}
