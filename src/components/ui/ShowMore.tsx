'use client';
import { Children, cloneElement, isValidElement, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Lista que en móvil muestra solo los primeros `limit` elementos y un botón "Ver todo".
 * Desde `sm` (≥640px) siempre se ve completa. Los hijos deben ser <li>.
 */
export function ShowMore({
  children,
  limit = 6,
  label,
  as = 'ul',
  className = '',
}: {
  children: React.ReactNode;
  limit?: number;
  label: string;
  as?: 'ul' | 'ol';
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const items = Children.toArray(children);
  const List = as;
  const hidden = items.length - limit;
  return (
    <>
      <List className={className}>
        {items.map((child, i) => {
          if (i < limit || open || !isValidElement<{ className?: string }>(child)) return child;
          return cloneElement(child, { className: `${child.props.className ?? ''} max-sm:hidden` });
        })}
      </List>
      {hidden > 0 && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-purple/15 bg-white/70 px-5 font-display text-[15px] font-bold text-purple transition-colors hover:border-orange hover:text-orange sm:hidden"
        >
          {label}
          <ChevronDown aria-hidden className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
