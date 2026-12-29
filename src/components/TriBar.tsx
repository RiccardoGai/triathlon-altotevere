/** Swim (blue), bike (red), run (yellow), like the figures in the logo: the three-segment mark under the headings. Decorative. */
export function TriBar({ onBlue = false }: { onBlue?: boolean }) {
  return (
    <div className={`tri-bar ${onBlue ? 'tri-bar--on-blue' : ''}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
}
