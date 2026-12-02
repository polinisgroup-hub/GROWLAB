import { Asterisk } from './Symbols';

export function Eyebrow({ children, tone = 'butter', className = '' }: { children: React.ReactNode; tone?: 'butter' | 'orange' | 'lavender' | 'purple' | 'warm'; className?: string }) {
  const c = { butter: 'text-butter', orange: 'text-orange', lavender: 'text-lavender', purple: 'text-purple', warm: 'text-warm' }[tone];
  return (
    <p className={`eyebrow ${c} ${className}`}>
      <Asterisk className="h-3.5 w-3.5" />
      {children}
    </p>
  );
}
