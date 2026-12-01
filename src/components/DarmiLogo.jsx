// Logo de Darmi: anillo y asta en el color del texto (currentColor) y dos puntos lima.
const DarmiLogo = ({ className = '', title }) => (
  <svg viewBox="205 168 268 346" className={className} role={title ? 'img' : undefined}
       aria-hidden={title ? undefined : true} aria-label={title}>
    <g fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round">
      <circle cx="317" cy="402" r="92" />
      <path d="M429 494L429 212" />
    </g>
    <circle cx="429" cy="212" r="37" fill="#c6f432" />
    <circle cx="317" cy="402" r="23" fill="#c6f432" />
  </svg>
)
export default DarmiLogo
