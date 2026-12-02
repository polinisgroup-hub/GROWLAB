/* eslint-disable @next/next/no-img-element */
type Tone = 'crema' | 'morado' | 'mantequilla';

/** Logotipo oficial: solo cambia el color, nunca proporción ni composición. */
export function Logo({ tone = 'crema', className = '' }: { tone?: Tone; className?: string }) {
  return <img src={`/brand/logo-${tone}.webp`} alt="Grow Lab" width={1200} height={438} className={className} />;
}

export function Flower({ g = 'morado', className = '', alt = '' }: { g?: 'morado' | 'crema' | 'mantequilla'; className?: string; alt?: string }) {
  return <img src={`/brand/flor-g-${g}.webp`} alt={alt} width={518} height={594} className={className} loading="lazy" />;
}

export function Mascot({ variant = 'marca', className = '', alt = 'Florecita, la mascota de Grow Lab' }: { variant?: 'marca' | 'original'; className?: string; alt?: string }) {
  return <img src={`/brand/mascota-${variant}.webp`} alt={alt} width={519} height={640} className={className} loading="lazy" />;
}
