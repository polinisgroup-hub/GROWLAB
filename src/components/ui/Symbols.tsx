/**
 * Universo gráfico Grow Lab (Manual v2.2 · 10):
 * asterisco, destello, cursor y resorte. Trazo redondeado, color heredado (currentColor).
 */
type P = { className?: string; style?: React.CSSProperties };

export function Asterisk({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    </svg>
  );
}

export function Sparkle({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden fill="currentColor">
      <path d="M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z" />
    </svg>
  );
}

export function Cursor({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden fill="currentColor" stroke="#23003F" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M4 2.5 19.5 12l-6.6 1.6 3.7 6.9-3 1.6-3.7-6.9L4.8 19.6Z" />
    </svg>
  );
}

export function Spring({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 80 24" className={className} style={style} aria-hidden fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M2 12c6 0 6-9 12-9s6 18 12 18 6-18 12-18 6 18 12 18 6-18 12-18 6 9 12 9" />
    </svg>
  );
}

/** Flecha manuscrita para anotaciones con Caveat */
export function HandArrow({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 60 40" className={className} style={style} aria-hidden fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8c14 0 30 6 40 22" />
      <path d="M34 28l10 3 3-10" />
    </svg>
  );
}
