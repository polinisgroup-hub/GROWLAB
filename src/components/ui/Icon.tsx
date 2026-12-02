import { Sparkles, Palette, Instagram, CalendarDays, Mail, MessageCircle, Bot, Link2, BookOpen, Lightbulb, Pencil, MousePointer2, Flower2 } from 'lucide-react';

const map = {
  sparkles: Sparkles, palette: Palette, instagram: Instagram, calendar: CalendarDays, mail: Mail,
  message: MessageCircle, bot: Bot, link: Link2, book: BookOpen, bulb: Lightbulb, pencil: Pencil,
  cursor: MousePointer2, flower: Flower2,
};
export type IconName = keyof typeof map;

export function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const C = map[name];
  return <C aria-hidden className={className} strokeWidth={2} />;
}
