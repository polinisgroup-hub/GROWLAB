/* eslint-disable @next/next/no-img-element */
import { testimonialWall, testimonialsHeadingSub, type WallItem, type ChatTestimonial } from '@/content/testimonials';
import { testimonialsHeading } from '@/content/landing';
import { Eyebrow } from '../ui/Eyebrow';

/**
 * Muro de testimonios (mismo formato que la landing del Taller Canva + Claude):
 * columnas de capturas y burbujas de WhatsApp que se desplazan solas hacia arriba.
 * Se pausa al pasar el mouse; con "reducir movimiento" queda quieto y se puede hacer scroll.
 */
function ChatBubble({ c }: { c: ChatTestimonial }) {
  return (
    <div className="relative max-w-full rounded-2xl rounded-tl-md bg-white p-3 text-left text-[#111B21] shadow-sm">
      {c.name && <p className="mb-1 text-[13px] font-semibold" style={{ color: c.color ?? '#23003F' }}>{c.name}</p>}
      {c.replyTo && (
        <div className="mb-2 rounded-md border-l-4 border-[#B88A3E] bg-[#F3F3F3] px-2.5 py-1.5">
          <p className="text-[12px] font-semibold text-[#8C6A30]">{c.replyTo.author}</p>
          <p className="line-clamp-2 text-[12px] text-[#54656F]">{c.replyTo.text}</p>
        </div>
      )}
      <p className="whitespace-pre-line text-[14px] leading-[1.42]">{c.text}</p>
      {c.time && <p className="mt-1 text-right text-[11px] text-[#667781]">{c.time}</p>}
      {c.reaction && (
        <span className="absolute -bottom-3 left-3 rounded-full bg-white px-1.5 py-0.5 text-[12px] shadow ring-1 ring-black/5">{c.reaction}</span>
      )}
    </div>
  );
}

function Card({ item, hidden }: { item: WallItem; hidden?: boolean }) {
  const tall = item.type === 'captura' && item.h > item.w * 1.5;
  return (
    <li aria-hidden={hidden || undefined} className={`mb-5 flex items-center justify-center rounded-[26px] bg-purple-950 ${tall ? 'p-0' : 'px-5 py-8'} shadow-[0_24px_50px_-28px_rgba(35,0,63,.8)]`}>
      {item.type === 'captura' ? (
        <img src={item.src} alt={item.alt} width={item.w} height={item.h} loading="lazy" decoding="async"
          className={`h-auto w-full ${tall ? 'rounded-[26px]' : 'max-w-[340px] rounded-xl'}`} />
      ) : (
        <ChatBubble c={item} />
      )}
    </li>
  );
}

function Column({ items, duration, className = '' }: { items: WallItem[]; duration: number; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      {/* la lista va duplicada para que el desplazamiento sea continuo */}
      <ul className="wall-col flex flex-col" style={{ ['--wall-duration' as string]: `${duration}s` }}>
        {[...items, ...items].map((it, i) => (
          <Card key={i} item={it} hidden={i >= items.length} />
        ))}
      </ul>
    </div>
  );
}

export function Testimonials() {
  if (!testimonialWall.length) return null;
  const cols: WallItem[][] = [[], [], []];
  testimonialWall.forEach((t, i) => cols[i % 3].push(t));

  return (
    <section id="testimonios" className="section overflow-hidden">
      <div className="container-page">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">{testimonialsHeading.eyebrow}</Eyebrow>
          <h2 className="h-section mt-5 text-balance">{testimonialsHeading.title}</h2>
          <p className="lead mx-auto mt-4 max-w-xl">{testimonialsHeadingSub}</p>
        </div>

        <div className="wall reveal relative mt-12 h-[640px] sm:h-[760px]">
          {/* móvil: una columna con todos */}
          <Column items={testimonialWall} duration={testimonialWall.length * 6} className="h-full md:hidden" />
          {/* desktop: tres columnas a distinto ritmo */}
          <div className="hidden h-full grid-cols-3 gap-5 md:grid">
            <Column items={cols[0]} duration={46} className="h-full" />
            <Column items={cols[1]} duration={58} className="h-full" />
            <Column items={cols[2]} duration={52} className="h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
