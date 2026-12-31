// The Design Library mark from the twlworks family (also in twlworks-web/src/components/Logo.astro):
// an easing curve over the amber bar. Colours default to the --logo-* tokens, so one SVG covers the
// light and dark variants; the OG renderer can't read CSS variables and passes its own.
export default function Logo({
  size = 32,
  bg = 'var(--logo-bg)',
  fg = 'var(--logo-fg)',
  bar = 'var(--logo-bar)',
}: { size?: number; bg?: string; fg?: string; bar?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true" className="logo">
      <rect x="8" y="8" width="184" height="184" rx="48" fill={bg} />
      <path d="M52 116C110 116 90 56 148 56" fill="none" stroke={fg} strokeWidth="16" strokeLinecap="round" />
      <rect x="44" y="137" width="112" height="10" rx="5" fill={bar} />
    </svg>
  )
}
