import { Eyebrow } from './Eyebrow';

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
};

export function SectionHeading({ eyebrow, title, sub, align = 'left', tone = 'dark', className = '' }: Props) {
  const center = align === 'center' ? 'text-center mx-auto items-center' : '';
  const sc = tone === 'dark' ? 'text-cream/75' : 'text-purple/75';
  return (
    <div className={`reveal flex max-w-3xl flex-col gap-5 ${center} ${className}`}>
      {eyebrow && <Eyebrow tone={tone === 'dark' ? 'butter' : 'orange'}>{eyebrow}</Eyebrow>}
      <h2 className="h-section text-balance">{title}</h2>
      {sub && <p className={`text-lg leading-relaxed sm:text-xl ${sc}`}>{sub}</p>}
    </div>
  );
}
