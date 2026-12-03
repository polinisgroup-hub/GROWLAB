import {
  CalendarDays, Users, Sparkles, Clapperboard, Palette, Search, Mail, Link2, MessageCircle, Bot, BookOpen, Repeat, ListChecks, TrendingUp, Briefcase, Wallet,
} from 'lucide-react';

const map = {
  calendar: CalendarDays, users: Users, sparkles: Sparkles, video: Clapperboard, palette: Palette, search: Search,
  mail: Mail, link: Link2, message: MessageCircle, bot: Bot, book: BookOpen, repeat: Repeat, listChecks: ListChecks, trending: TrendingUp, briefcase: Briefcase, wallet: Wallet,
};
export type IconName = keyof typeof map;

export function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const C = map[name];
  return <C aria-hidden className={className} strokeWidth={2} />;
}
