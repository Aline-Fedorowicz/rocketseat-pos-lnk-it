import { Link } from 'react-router'

export function LogoIcon({ className = 'size-6' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g transform="rotate(-45 16 16)">
        <rect x="3" y="10.5" width="15" height="11" rx="5.5" />
        <rect x="14" y="10.5" width="15" height="11" rx="5.5" />
      </g>
    </svg>
  )
}

export function Logo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 text-blue-base"
      aria-label="lnk.it — página inicial"
    >
      <LogoIcon className="size-7" />
      <span className="text-xl font-bold tracking-tight">lnk.it</span>
    </Link>
  )
}
