import type { SVGProps } from 'react'

// Line icon in the stroke style of the Figma ui icon set (22px, My Page menu). Colored by the text color (currentColor); size it with a class.
export function BellIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 22 22"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 9.5a5 5 0 0110 0c0 4 1.500 5 1.500 5h-13S6 13.500 6 9.500z" />
      <path d="M9.300 17.500a1.800 1.800 0 003.400 0" />
    </svg>
  )
}
