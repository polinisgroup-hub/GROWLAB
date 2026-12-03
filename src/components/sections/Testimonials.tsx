import { testimonials, testimonialsSection, type Testimonial } from '@/content/testimonials';
import { Eyebrow } from '../ui/Eyebrow';

/**
 * Testimonios con el mismo componente de la landing del taller:
 * tarjetas blancas redondeadas en columnas que suben solas (1 en móvil, 2 en tablet, 3 en desktop),
 * con desvanecido arriba y abajo. Se pausa al pasar el mouse.
 */
function Card({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden || undefined}
      className="w-full overflow-hidden rounded-3xl border border-purple-950/[0.06] bg-white p-3 shadow-lg shadow-purple-950/10">
      <div className="relative rounded-2xl rounded-tl-md bg-[#F7F5F2] p-3.5 text-left text-[#111B21]">
        {t.name && <p className="mb-1 text-[13px] font-semibold" style={{ color: t.color ?? '#23003F' }}>{t.name}</p>}
        {t.replyTo && (
          <div className="mb-2 rounded-md border-l-4 border-[#B88A3E] bg-white/80 px-2.5 py-1.5">
            <p className="text-[12px] font-semibold text-[#8C6A30]">{t.replyTo.author}</p>
            <p className="line-clamp-2 text-[12px] text-[#54656F]">{t.replyTo.text}</p>
          </div>
        )}
        <p className="whitespace-pre-line text-[14.5px] leading-[1.45]">{t.text}</p>
        {t.time && <p className="mt-1 text-right text-[11px] text-[#667781]">{t.time}</p>}
      </div>
      {t.reaction && (
        <span className="-mt-2 ml-4 inline-block rounded-full bg-white px-1.5 py-0.5 text-[12px] shadow ring-1 ring-black/5">{t.reaction}</span>
      )}
    </li>
  );
}

function Column({ items, duration, className = '' }: { items: Testimonial[]; duration: number; className?: string }) {
  return (
    <div className={`w-full max-w-xs ${className}`}>
      {/* lista duplicada para que el desplazamiento sea continuo */}
      <ul className="wall-col flex flex-col gap-6 pb-6" style={{ ['--wall-duration' as string]: `${duration}s` }}>
        {[...items, ...items].map((t, i) => (
          <Card key={i} t={t} hidden={i >= items.length} />
        ))}
      </ul>
    </div>
  );
}

export function Testimonials() {
  if (!testimonials.length) return null;
  const cols: Testimonial[][] = [[], [], []];
  testimonials.forEach((t, i) => cols[i % 3].push(t));
  // ~7 s por tarjeta: el mismo ritmo pausado de la landing del taller
  const dur = (n: number) => Math.round(n * 7);

  return (
    <section id="testimonios" className="section overflow-hidden bg-white">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">{testimonialsSection.eyebrow}</Eyebrow>
          <h2 className="h-section mt-5 text-balance">{testimonialsSection.title}</h2>
          <p className="lead mx-auto mt-4 max-w-xl">{testimonialsSection.subtitle}</p>
        </div>

        <div className="wall mt-14 flex max-h-[640px] justify-center gap-6 overflow-hidden">
          {/* móvil: una columna con todos los mensajes */}
          <Column items={testimonials} duration={dur(testimonials.length)} className="md:hidden" />
          <Column items={cols[0]} duration={dur(cols[0].length)} className="hidden md:block" />
          <Column items={cols[1]} duration={dur(cols[1].length) + 8} className="hidden md:block" />
          <Column items={cols[2]} duration={dur(cols[2].length) + 4} className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
