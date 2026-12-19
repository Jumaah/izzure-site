export function SectionLabel({ children, inverse = false }: { children: string; inverse?: boolean }) {
  return (
    <p className={`section-label ${inverse ? 'is-inverse' : ''}`}>
      <span className="section-label-rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
