"use client";

/**
 * Pocket Assistant Cards — adaptado a Grow Lab.
 * Original: tres "bolsillos" con tarjetas que se sacan (clic o arrastre hacia arriba)
 * y se barajan (pastilla 1/3). Se mantuvo la mecánica; se cambiaron:
 *  - contenido de ejemplo → lo que Claude te entrega en Grow Lab (en español)
 *  - colores → paleta oficial (morado, lavanda, naranja, mantequilla, crema, naranja cálido)
 *  - emblema genérico → asterisco Grow Lab + flor en el bolsillo
 *  - textos de interfaz y accesibilidad → español
 */

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export type PocketTheme = "auto" | "light" | "dark";

export interface PocketAssistantCardsProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Texto en la solapa superior del bolsillo central (usa \n para saltos de línea) */
  headline?: string;
  /** Texto en la solapa inferior del bolsillo derecho (usa \n para saltos de línea) */
  subheadline?: string;
  /** Activa hover, arrastre, barajar tarjetas e interacciones internas */
  interactive?: boolean;
  /** Asoma las tarjetas una por una de forma automática */
  autoPeek?: boolean;
  /** Sonidos sutiles de papel al interactuar */
  soundEnabled?: boolean;
  theme?: PocketTheme;
  activeIndex?: number | null;
  onActiveIndexChange?: (index: number | null) => void;
}

/* -------------------------------------------------------------------------- */
/*  CONTENIDO: 3 BOLSILLOS × 3 TARJETAS                                       */
/* -------------------------------------------------------------------------- */

interface ChecklistItem {
  id: string;
  amount: number;
  unit: string;
  name: string;
}

interface ChecklistNote {
  id: string;
  date: string;
  prompt: string;
  title: string;
  sticker: "reel" | "carousel" | "calendar";
  items: ChecklistItem[];
}

interface FlowWaypoint {
  id: string;
  label: string;
  distance: string;
  duration: string;
  x: number;
  y: number;
}

interface FlowNote {
  id: string;
  date: string;
  prompt: string;
  routeTitle: string;
  startPoint: string;
  pathD: string;
  waypoints: FlowWaypoint[];
  steps: string[];
}

interface CopySegment {
  tag: string;
  text: string;
}

interface CopyNote {
  id: string;
  date: string;
  prompt: string;
  title: string;
  sticker: "pages" | "letter" | "wave";
  tags: string[];
  segments: CopySegment[];
}

const CONTENT_DECK: ChecklistNote[] = [
  {
    id: "plan-semana",
    date: "Lun · 9:00",
    prompt: "Dame mi plan de contenido de esta semana para vender mi mentoría.",
    title: "Plan de contenido",
    sticker: "reel",
    items: [
      { id: "reels", amount: 3, unit: "", name: "Reels con hook" },
      { id: "carruseles", amount: 2, unit: "", name: "carruseles educativos" },
      { id: "stories", amount: 5, unit: "", name: "Stories de conexión" },
      { id: "live", amount: 1, unit: "", name: "Live de preguntas" },
      { id: "email", amount: 1, unit: "", name: "email a tu lista" },
    ],
  },
  {
    id: "una-idea",
    date: "Mar · 10:15",
    prompt: "Convierte esta idea en contenido: “deja de hacerlo todo sola”.",
    title: "1 idea → 5 piezas",
    sticker: "carousel",
    items: [
      { id: "reel", amount: 1, unit: "", name: "Reel de 30 segundos" },
      { id: "carrusel", amount: 1, unit: "", name: "carrusel de 7 slides" },
      { id: "stories", amount: 5, unit: "", name: "Stories con encuesta" },
      { id: "email", amount: 1, unit: "", name: "email con historia" },
      { id: "caption", amount: 1, unit: "", name: "caption con CTA" },
    ],
  },
  {
    id: "tu-semana",
    date: "Dom · 19:00",
    prompt: "Organízame la semana: contenido, clientas y lanzamiento.",
    title: "Tu semana",
    sticker: "calendar",
    items: [
      { id: "crear", amount: 2, unit: "h", name: "bloque de contenido" },
      { id: "clientas", amount: 3, unit: "", name: "llamadas con clientas" },
      { id: "follow", amount: 1, unit: "h", name: "emails y follow-ups" },
      { id: "metricas", amount: 30, unit: "min", name: "revisar métricas" },
      { id: "libre", amount: 1, unit: "", name: "tarde libre ✨" },
    ],
  },
];

const FLOW_DECK: FlowNote[] = [
  {
    id: "manychat",
    date: "Mar · 11:30",
    prompt: "Créame un flujo de ManyChat para cuando comenten GUÍA en mi Reel.",
    routeTitle: "Flujo: palabra clave GUÍA",
    startPoint: "Empieza en: comentario del Reel",
    pathD: "M22 32 C 38 14, 58 14, 74 27 S 108 38, 126 24 S 146 16, 158 23",
    waypoints: [
      { id: "m1", label: "Comentario", distance: "0 min", duration: "Al instante", x: 22, y: 32 },
      { id: "m2", label: "DM + pregunta", distance: "1 min", duration: "Automático", x: 92, y: 30 },
      { id: "m3", label: "Oferta", distance: "24 h", duration: "Follow-up", x: 158, y: 23 },
    ],
    steps: [
      "Responde el comentario y envía un DM automático con la guía",
      "Pregunta qué necesita y, a las 24 h, envía la oferta ideal",
    ],
  },
  {
    id: "whatsapp",
    date: "Mié · 16:40",
    prompt: "Ayúdame a responder a esta prospecta de WhatsApp que me dijo “lo pienso”.",
    routeTitle: "Conversación: “lo pienso”",
    startPoint: "Empieza en: mensaje de la prospecta",
    pathD: "M22 24 C 46 38, 68 34, 92 22 S 134 14, 158 30",
    waypoints: [
      { id: "w1", label: "Escuchar", distance: "Paso 1", duration: "Empatía", x: 22, y: 24 },
      { id: "w2", label: "Detectar la duda", distance: "Paso 2", duration: "Pregunta", x: 92, y: 22 },
      { id: "w3", label: "Siguiente paso", distance: "Paso 3", duration: "Propuesta", x: 158, y: 30 },
    ],
    steps: [
      "Valida su duda y pregunta qué la frena exactamente",
      "Responde la objeción y propone el siguiente paso con fecha",
    ],
  },
  {
    id: "emails",
    date: "Jue · 8:20",
    prompt: "Arma mi secuencia de bienvenida para quien descarga mi guía gratis.",
    routeTitle: "Secuencia: bienvenida",
    startPoint: "Empieza en: descarga del lead magnet",
    pathD: "M22 34 C 44 26, 62 12, 92 18 S 132 36, 158 18",
    waypoints: [
      { id: "e1", label: "Email 1", distance: "Día 0", duration: "Bienvenida", x: 22, y: 34 },
      { id: "e2", label: "Email 2", distance: "Día 2", duration: "Historia", x: 92, y: 18 },
      { id: "e3", label: "Email 3", distance: "Día 4", duration: "Oferta", x: 158, y: 18 },
    ],
    steps: [
      "Entrega la guía y cuenta quién eres en tres líneas",
      "Comparte un caso real y cierra con la invitación a tu oferta",
    ],
  },
];

const COPY_DECK: CopyNote[] = [
  {
    id: "guion-reel",
    date: "Vie · 12:00",
    prompt: "Escríbeme un guion de Reel con hook, valor y CTA.",
    title: "Guion de Reel",
    sticker: "pages",
    tags: ["Hook", "Valor", "CTA"],
    segments: [
      { tag: "Hook", text: "¿Sigues haciendo todo sola en tu negocio?" },
      { tag: "Valor", text: " Esta semana le delegué a Claude mi plan de contenido, mis emails y mis respuestas de WhatsApp." },
      { tag: "CTA", text: "Comenta SISTEMA y te cuento cómo lo hice." },
    ],
  },
  {
    id: "email-lanzamiento",
    date: "Sáb · 9:30",
    prompt: "Escribe el asunto y la apertura de mi email de lanzamiento.",
    title: "Email de lanzamiento",
    sticker: "letter",
    tags: ["Asunto", "Historia", "CTA"],
    segments: [
      { tag: "Asunto", text: "Lo que cambió cuando dejé de hacerlo todo sola." },
      { tag: "Historia", text: " Hace un año respondía cada mensaje a mano y publicaba sin plan." },
      { tag: "CTA", text: "Hoy trabajo con sistemas. Las puertas abren el lunes: ¿te guardo tu lugar?" },
    ],
  },
  {
    id: "bio",
    date: "Lun · 18:10",
    prompt: "Mejora la bio de mi Instagram para que se entienda qué ofrezco.",
    title: "Nueva bio",
    sticker: "wave",
    tags: ["Quién", "Qué", "CTA"],
    segments: [
      { tag: "Quién", text: "Ayudo a emprendedoras a vender con su contenido." },
      { tag: "Qué", text: " Estrategia + IA para trabajar menos horas y con más claridad." },
      { tag: "CTA", text: "👇 Descarga la guía gratis y empieza hoy." },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  MOVIMIENTO Y SONIDO                                                       */
/* -------------------------------------------------------------------------- */

const SPRING_CARD = {
  type: "spring" as const,
  stiffness: 340,
  damping: 28,
  mass: 0.85,
};

function usePocketAudio(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const getContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playSound = useCallback(
    (kind: "slide" | "snap" | "tick") => {
      if (!enabled) return;
      const ctx = getContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (kind === "tick") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.055);
        return;
      }

      const duration = kind === "slide" ? 0.13 : 0.075;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(kind === "slide" ? 1350 : 620, now);
      filter.frequency.exponentialRampToValueAtTime(kind === "slide" ? 2100 : 280, now + duration);
      filter.Q.value = kind === "slide" ? 1.4 : 2.0;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(kind === "slide" ? 0.07 : 0.09, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + duration + 0.01);
    },
    [enabled, getContext]
  );

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return playSound;
}

/* -------------------------------------------------------------------------- */
/*  ILUSTRACIONES Y COSTURAS                                                  */
/* -------------------------------------------------------------------------- */

function StitchOverlay({ className, radius = 11 }: { className?: string; radius?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-[6px] h-[calc(100%-12px)] w-[calc(100%-12px)] overflow-visible",
        className
      )}
    >
      <rect
        x="0.75"
        y="0.75"
        width="calc(100% - 1.5px)"
        height="calc(100% - 1.5px)"
        rx={radius}
        ry={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Asterisco Grow Lab (símbolo oficial del universo gráfico) */
function BrandEmblemSvg({ className, strokeColor = "currentColor" }: { className?: string; strokeColor?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function MiniAvatarBadge({ accent }: { accent: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-black/10 bg-[#23003F] shadow-xs"
    >
      <svg viewBox="0 0 18 18" className="h-full w-full">
        <rect width="18" height="18" fill="#23003F" />
        <circle cx="9" cy="6.8" r="3" fill={accent} />
        <path d="M3.5 16.5c.8-3.1 2.9-4.7 5.5-4.7s4.7 1.6 5.5 4.7" fill={accent} fillOpacity="0.85" />
      </svg>
    </span>
  );
}

function ContentSticker({ kind }: { kind: ChecklistNote["sticker"] }) {
  return (
    <div
      aria-hidden="true"
      className="h-[44px] w-[44px] shrink-0 rotate-[3deg] overflow-hidden rounded-[8px] border-2 border-white bg-[#23003F] shadow-[0_6px_14px_rgba(35,0,63,0.22)]"
    >
      {kind === "reel" && (
        <svg viewBox="0 0 48 48" className="h-full w-full">
          <rect width="48" height="48" fill="#23003F" />
          <rect x="15" y="8" width="18" height="32" rx="4" fill="#FFEED9" />
          <rect x="17" y="12" width="14" height="22" rx="2" fill="#F94500" />
          <path d="M22 19v8l6-4z" fill="#FFEED9" />
          <circle cx="24" cy="37" r="1.3" fill="#23003F" />
        </svg>
      )}
      {kind === "carousel" && (
        <svg viewBox="0 0 48 48" className="h-full w-full">
          <rect width="48" height="48" fill="#23003F" />
          <rect x="6" y="14" width="14" height="20" rx="3" fill="#BCACCE" />
          <rect x="17" y="11" width="14" height="26" rx="3" fill="#FFE7A0" />
          <rect x="28" y="14" width="14" height="20" rx="3" fill="#FF9D21" />
          <circle cx="20" cy="41" r="1.5" fill="#FFEED9" />
          <circle cx="24" cy="41" r="1.5" fill="#FFEED9" fillOpacity=".5" />
          <circle cx="28" cy="41" r="1.5" fill="#FFEED9" fillOpacity=".5" />
        </svg>
      )}
      {kind === "calendar" && (
        <svg viewBox="0 0 48 48" className="h-full w-full">
          <rect width="48" height="48" fill="#23003F" />
          <rect x="9" y="11" width="30" height="27" rx="4" fill="#FFEED9" />
          <rect x="9" y="11" width="30" height="8" rx="4" fill="#F94500" />
          <rect x="15" y="7" width="3" height="7" rx="1.5" fill="#FFE7A0" />
          <rect x="30" y="7" width="3" height="7" rx="1.5" fill="#FFE7A0" />
          <rect x="14" y="23" width="5" height="4" rx="1" fill="#BCACCE" />
          <rect x="21.5" y="23" width="5" height="4" rx="1" fill="#FF9D21" />
          <rect x="29" y="23" width="5" height="4" rx="1" fill="#BCACCE" />
          <rect x="14" y="30" width="5" height="4" rx="1" fill="#FFE7A0" />
          <rect x="21.5" y="30" width="5" height="4" rx="1" fill="#BCACCE" />
        </svg>
      )}
    </div>
  );
}

function InteractiveFlowMap({
  note,
  uid,
  activeWaypointId,
  onSelectWaypoint,
  interactive,
  prefersReducedMotion,
}: {
  note: FlowNote;
  uid: string;
  activeWaypointId: string;
  onSelectWaypoint: (id: string) => void;
  interactive: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const activeWp = note.waypoints.find((w) => w.id === activeWaypointId) ?? note.waypoints[2];

  return (
    <div className="relative overflow-hidden rounded-[8px] border border-[#F0C75E] bg-[#FFF8E6]">
      <svg viewBox="0 0 180 48" className="block h-[46px] w-full">
        <defs>
          <linearGradient id={`${uid}-map-${note.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFBF2" />
            <stop offset="100%" stopColor="#FFEFC6" />
          </linearGradient>
        </defs>
        <rect width="180" height="48" fill={`url(#${uid}-map-${note.id})`} />
        <path d="M12 36c8-12 22-22 38-18s24 12 38 10 22-16 38-14 32 8 40 22v12H12V36z" fill="#E7DEEF" fillOpacity="0.85" />
        <ellipse cx="92" cy="28" rx="18" ry="10" fill="#DCD0E8" />
        <ellipse cx="144" cy="26" rx="15" ry="11" fill="#FFE1C2" />

        <motion.path
          key={note.id}
          d={note.pathD}
          fill="none"
          stroke="#5A1A86"
          strokeWidth="2"
          strokeDasharray="3.5 3"
          strokeLinecap="round"
          initial={prefersReducedMotion ? false : { opacity: 0.35 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
        />

        {note.waypoints.map((wp) => {
          const isSelected = wp.id === activeWp.id;
          return (
            <g
              key={wp.id}
              onClick={(e) => {
                if (!interactive) return;
                e.stopPropagation();
                onSelectWaypoint(wp.id);
              }}
              className={interactive ? "cursor-pointer" : undefined}
            >
              {isSelected && <circle cx={wp.x} cy={wp.y} r="6.5" fill="#F94500" fillOpacity="0.22" />}
              <circle cx={wp.x} cy={wp.y} r={isSelected ? 4 : 3} fill={isSelected ? "#F94500" : "#5A1A86"} stroke="#FFFFFF" strokeWidth="1.3" />
              {isSelected && <circle cx={wp.x} cy={wp.y} r="1.4" fill="#FFFFFF" />}
            </g>
          );
        })}
      </svg>

      <div className="flex items-center justify-between border-t border-[#F0C75E]/70 bg-[#FFF1CC]/90 px-2 py-0.5 text-[8px] font-semibold text-[#23003F] tabular-nums">
        <span className="truncate">{activeWp.label}</span>
        <span>
          {activeWp.distance} · {activeWp.duration}
        </span>
      </div>
    </div>
  );
}

function CopySticker({ kind }: { kind: CopyNote["sticker"] }) {
  if (kind === "letter") {
    return (
      <div aria-hidden="true" className="relative h-[48px] w-[52px] shrink-0">
        <div className="absolute inset-0 rotate-[6deg] rounded-[6px] border-2 border-white bg-[#FFEED9] shadow-[0_6px_14px_rgba(35,0,63,0.2)]">
          <svg viewBox="0 0 52 44" className="h-full w-full">
            <path d="M4 6l22 17L48 6" fill="none" stroke="#5A1A86" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="26" cy="23" r="5" fill="#F94500" />
          </svg>
        </div>
      </div>
    );
  }
  if (kind === "wave") {
    return (
      <div aria-hidden="true" className="relative h-[48px] w-[52px] shrink-0">
        <div className="absolute inset-0 -rotate-[4deg] rounded-[6px] border-2 border-white bg-[#23003F] p-1.5 shadow-[0_6px_14px_rgba(35,0,63,0.22)]">
          <svg viewBox="0 0 44 36" className="h-full w-full">
            <rect x="20" y="3" width="5" height="30" rx="1.5" fill="#BCACCE" fillOpacity="0.35" />
            <path d="M2 18 Q 7 4, 12 18 T 22 18 T 32 18 T 42 18" fill="none" stroke="#FF9D21" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="relative h-[50px] w-[54px] shrink-0">
      <div className="absolute left-0 top-0.5 h-[42px] w-[32px] -rotate-[8deg] rounded-[5px] border border-white bg-[#F3EEF8] p-1.5 shadow-[0_4px_10px_rgba(35,0,63,0.18)]">
        <div className="mb-1 h-1.5 w-4/5 rounded-full bg-[#9C88B5]" />
        <div className="mb-1 h-1 w-full rounded-full bg-[#D3C6E0]" />
        <div className="mb-1 h-1 w-3/4 rounded-full bg-[#D3C6E0]" />
        <div className="h-1 w-5/6 rounded-full bg-[#D3C6E0]" />
      </div>
      <div className="absolute bottom-0 right-0 h-[44px] w-[34px] rotate-[10deg] rounded-[5px] border border-white bg-[#FFF8EF] p-1.5 shadow-[0_6px_14px_rgba(35,0,63,0.22)]">
        <div className="mb-1 h-1.5 w-3/4 rounded-full bg-[#F94500]" />
        <div className="mb-1 h-1 w-full rounded-full bg-[#E3D8EC]" />
        <div className="mb-1 h-1 w-full rounded-full bg-[#E3D8EC]" />
        <div className="mb-1 h-1 w-4/5 rounded-full bg-[#E3D8EC]" />
        <div className="h-1 w-2/3 rounded-full bg-[#E3D8EC]" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  PASTILLA PARA BARAJAR TARJETAS                                            */
/* -------------------------------------------------------------------------- */

function DeckCyclePill({
  index,
  total,
  onNext,
  tone,
  label,
}: {
  index: number;
  total: number;
  onNext: () => void;
  tone: "coral" | "lavender" | "pink";
  label: string;
}) {
  const toneClass =
    tone === "coral"
      ? "bg-[#23003F]/85 text-[#FFEED9] hover:bg-[#23003F] border-[#FFE7A0]/40"
      : tone === "pink"
      ? "bg-[#23003F]/85 text-[#FFEED9] hover:bg-[#23003F] border-white/35"
      : "bg-[#23003F]/15 text-[#23003F] hover:bg-[#23003F]/25 border-[#23003F]/25";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onNext();
      }}
      aria-label={label}
      className={cn(
        "pointer-events-auto absolute bottom-3 right-3 z-30 inline-flex min-h-[28px] items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-tight tabular-nums backdrop-blur-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
        toneClass
      )}
    >
      <span>
        {index + 1}/{total}
      </span>
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" aria-hidden="true">
        <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  COMPONENTE PRINCIPAL                                                      */
/* -------------------------------------------------------------------------- */

const PocketAssistantCards = React.forwardRef<HTMLDivElement, PocketAssistantCardsProps>(
  (
    {
      headline = "Tu equipo\nen tu bolsillo",
      subheadline = "Donde\nestés",
      interactive = true,
      autoPeek = false,
      soundEnabled = false,
      theme: _theme = "light",
      activeIndex: controlledActiveIndex,
      onActiveIndexChange,
      className,
      ...rest
    },
    ref
  ) => {
    const rawId = useId();
    const uid = rawId.replace(/:/g, "");
    const prefersReducedMotion = useReducedMotion();
    const playSound = usePocketAudio(soundEnabled);

    const [uncontrolledActive, setUncontrolledActive] = useState<number | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [autoPeekIndex, setAutoPeekIndex] = useState<number | null>(null);

    const [contentIdx, setContentIdx] = useState(0);
    const [flowIdx, setFlowIdx] = useState(0);
    const [copyIdx, setCopyIdx] = useState(0);

    const [weeks, setWeeks] = useState<1 | 2>(1);
    const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
    const [selectedWaypoints, setSelectedWaypoints] = useState<Record<string, string>>({});
    const [highlightedTag, setHighlightedTag] = useState<string | null>(null);

    const activeIndex = controlledActiveIndex !== undefined ? controlledActiveIndex : uncontrolledActive;

    const setActiveIndex = useCallback(
      (next: number | null) => {
        if (controlledActiveIndex === undefined) setUncontrolledActive(next);
        onActiveIndexChange?.(next);
      },
      [controlledActiveIndex, onActiveIndexChange]
    );

    useEffect(() => {
      if (activeIndex === null) return;
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          playSound("snap");
          setActiveIndex(null);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeIndex, playSound, setActiveIndex]);

    useEffect(() => {
      if (!autoPeek || prefersReducedMotion || activeIndex !== null || hoveredIndex !== null) {
        setAutoPeekIndex(null);
        return;
      }
      let current = 0;
      setAutoPeekIndex(0);
      const timer = window.setInterval(() => {
        current = (current + 1) % 3;
        setAutoPeekIndex(current);
      }, 2400);
      return () => window.clearInterval(timer);
    }, [autoPeek, prefersReducedMotion, activeIndex, hoveredIndex]);

    const toggleCard = (idx: number) => {
      if (!interactive) return;
      const opening = activeIndex !== idx;
      playSound(opening ? "slide" : "snap");
      setActiveIndex(opening ? idx : null);
    };

    const handleCardDragEnd = (idx: number, _event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (!interactive) return;
      if (info.offset.y < -28 || info.velocity.y < -220) {
        if (activeIndex !== idx) {
          playSound("slide");
          setActiveIndex(idx);
        }
      } else if (info.offset.y > 24 || info.velocity.y > 220) {
        if (activeIndex === idx) {
          playSound("snap");
          setActiveIndex(null);
        }
      }
    };

    // Paleta Grow Lab (tema claro único: la landing usa fondo claro)
    const frameBorderClass = "border-[#23003F] bg-[#FFF4E6]";
    const centerFrameClass = "border-[#23003F] bg-[#23003F]";
    const lavenderFlapBgClass = "bg-[#BCACCE]";
    const stitchColorClass = "text-[#BCACCE]";

    const getCardMotion = (idx: number, baseRotate: number) => {
      const isExpanded = interactive && activeIndex === idx;
      const isHovered = interactive && hoveredIndex === idx;
      const isAutoPeeking = autoPeekIndex === idx;
      if (prefersReducedMotion) {
        return { y: isExpanded ? -30 : 0, rotate: isExpanded ? 0 : baseRotate, scale: isExpanded ? 1.03 : 1 };
      }
      if (isExpanded) return { y: -46, rotate: 0, scale: 1.05 };
      if (isHovered) return { y: -22, rotate: baseRotate * 0.35, scale: 1.02 };
      if (isAutoPeeking) return { y: -16, rotate: baseRotate * 0.55, scale: 1.015 };
      return { y: 0, rotate: baseRotate, scale: 1 };
    };

    const currentContent = CONTENT_DECK[contentIdx];
    const currentFlow = FLOW_DECK[flowIdx];
    const currentCopy = COPY_DECK[copyIdx];

    const headlineLines = headline.split("\n");
    const subheadlineLines = subheadline.split("\n");

    return (
      <div
        ref={ref}
        role="region"
        aria-label="Ejemplos de lo que Claude hace contigo en Grow Lab"
        className={cn("mx-auto w-full max-w-[850px] select-none py-8", className)}
        style={{ fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif" }}
        {...rest}
      >
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 pt-14 [scrollbar-width:none] sm:px-6 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:p-0 [&::-webkit-scrollbar]:hidden">
          {/* BOLSILLO 1: CONTENIDO */}
          <div
            className={cn(
              "relative h-[432px] w-[80%] max-w-[320px] shrink-0 snap-center rounded-[20px] border-[3px] transition-shadow duration-200 md:w-auto md:max-w-none",
              frameBorderClass,
              activeIndex === 0 ? "z-30" : hoveredIndex === 0 ? "z-20" : "z-10"
            )}
            onMouseEnter={() => interactive && setHoveredIndex(0)}
            onMouseLeave={() => interactive && setHoveredIndex(null)}
          >
            <div className="pointer-events-none absolute inset-x-[3px] top-[3px] h-[168px]">
              <StitchOverlay className={stitchColorClass} radius={11} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[2px] top-[36px] z-0 h-[120px] -rotate-[4deg] rounded-[14px] border-2 border-white/80 bg-[#FFE1CC] opacity-80 shadow-xs"
            />
            <div className={cn("absolute inset-x-[-6px] top-[42px]", activeIndex === 0 ? "z-40" : "z-10")}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.article
                  key={currentContent.id}
                  role="button"
                  tabIndex={interactive ? 0 : -1}
                  aria-expanded={activeIndex === 0}
                  aria-label={`${currentContent.title}, ${currentContent.date}. Toca o arrastra hacia arriba para sacarla del bolsillo.`}
                  drag={interactive && !prefersReducedMotion ? "y" : false}
                  dragConstraints={{ top: -82, bottom: 14 }}
                  dragElastic={0.18}
                  dragSnapToOrigin
                  onDragEnd={(e, info) => handleCardDragEnd(0, e, info)}
                  onClick={() => toggleCard(0)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleCard(0);
                    }
                  }}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, rotate: -10, scale: 0.96 }}
                  animate={{ opacity: 1, ...getCardMotion(0, -7.5) }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, rotate: -12, scale: 0.94 }}
                  transition={SPRING_CARD}
                  className={cn(
                    "overflow-hidden rounded-[15px] border-[2.5px] border-white bg-[#FFF4E6] text-[#23003F] shadow-[0_14px_30px_-10px_rgba(35,0,63,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F94500]",
                    interactive && "cursor-grab active:cursor-grabbing"
                  )}
                >
                  <div className="flex items-center justify-between px-3 pb-1.5 pt-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE1CC] py-0.5 pl-0.5 pr-2.5">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#F94500] text-white">
                        <BrandEmblemSvg className="h-2.5 w-2.5" strokeColor="#FFFFFF" />
                      </span>
                      <span className="text-[10px] font-semibold tabular-nums tracking-tight text-[#23003F]">{currentContent.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {interactive && activeIndex === 0 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            playSound("tick");
                            setWeeks((w) => (w === 1 ? 2 : 1));
                          }}
                          aria-label={`Cambiar a ${weeks === 1 ? 2 : 1} semana(s); ahora ${weeks}`}
                          className="rounded-full bg-[#F94500] px-1.5 py-0.5 text-[8.5px] font-bold tabular-nums text-[#23003F] transition-transform hover:scale-105"
                        >
                          {weeks} sem
                        </button>
                      )}
                      <MiniAvatarBadge accent="#FF9D21" />
                    </div>
                  </div>

                  <div className="flex justify-end px-3 pb-2">
                    <div className="max-w-[84%] rounded-[10px] rounded-tr-[4px] bg-white px-2.5 py-1.5 text-[9.5px] font-medium leading-[1.34] text-[#23003F] shadow-[0_2px_8px_rgba(35,0,63,0.06)]">
                      {currentContent.prompt}
                    </div>
                  </div>

                  <div className="relative bg-[#FFD9B8] px-3 pb-3.5 pt-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center justify-between">
                          <h3 className="text-[10.5px] font-bold tracking-tight text-[#23003F]">{currentContent.title}</h3>
                          {interactive && activeIndex === 0 && (
                            <span className="text-[8px] font-semibold text-[#5A1A86]">Toca para marcar</span>
                          )}
                        </div>
                        <ul className="space-y-0.5 text-[9px] font-medium leading-[1.35] tabular-nums text-[#23003F]">
                          {currentContent.items.map((item) => {
                            const key = `${currentContent.id}-${item.id}`;
                            const isChecked = Boolean(checkedItems[key]);
                            const scaled = item.amount * weeks;
                            const labelText = item.unit ? `${scaled} ${item.unit} ${item.name}` : `${scaled} ${item.name}`;
                            return (
                              <li key={item.id}>
                                <button
                                  type="button"
                                  disabled={!interactive || activeIndex !== 0}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    playSound("tick");
                                    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
                                  }}
                                  className={cn(
                                    "flex w-full items-center gap-1.5 text-left transition-opacity",
                                    isChecked && "line-through opacity-55",
                                    interactive && activeIndex === 0 && "cursor-pointer hover:opacity-80"
                                  )}
                                >
                                  <span
                                    aria-hidden="true"
                                    className={cn(
                                      "inline-flex h-2 w-2 shrink-0 items-center justify-center rounded-[2px] transition-colors",
                                      isChecked ? "bg-[#23003F]" : "bg-[#F94500]"
                                    )}
                                  />
                                  <span className="truncate">{labelText}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                      <ContentSticker kind={currentContent.sticker} />
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <div
              onClick={() => toggleCard(0)}
              className={cn(
                "absolute inset-x-[3px] bottom-[3px] z-20 flex h-[148px] items-center justify-center rounded-[15px] bg-[#F94500] shadow-[0_-6px_16px_rgba(35,0,63,0.16)]",
                interactive && "cursor-pointer"
              )}
            >
              <StitchOverlay className="text-[#FF9D21]/90" radius={10} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/flor-g-crema.webp" alt="" aria-hidden="true" className="relative z-10 h-16 w-auto drop-shadow-[0_6px_10px_rgba(35,0,63,.3)]" />
              <span className="absolute left-4 top-4 z-10 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#23003F]">Contenido</span>
              {interactive && (
                <DeckCyclePill
                  index={contentIdx}
                  total={CONTENT_DECK.length}
                  tone="coral"
                  label="Siguiente tarjeta de contenido"
                  onNext={() => {
                    playSound("slide");
                    setContentIdx((i) => (i + 1) % CONTENT_DECK.length);
                  }}
                />
              )}
            </div>
          </div>

          {/* BOLSILLO 2: FLUJOS Y AUTOMATIZACIONES */}
          <div
            className={cn(
              "relative h-[432px] w-[80%] max-w-[320px] shrink-0 snap-center rounded-[20px] border-[3px] transition-shadow duration-200 md:w-auto md:max-w-none",
              centerFrameClass,
              activeIndex === 1 ? "z-30" : hoveredIndex === 1 ? "z-20" : "z-10"
            )}
            onMouseEnter={() => interactive && setHoveredIndex(1)}
            onMouseLeave={() => interactive && setHoveredIndex(null)}
          >
            <div
              onClick={() => toggleCard(1)}
              className={cn(
                "absolute inset-x-[3px] top-[3px] z-10 flex h-[132px] items-center justify-center rounded-[15px] bg-[#FFE7A0] px-5 text-center",
                interactive && "cursor-pointer"
              )}
            >
              <StitchOverlay className="text-[#F0C75E]/90" radius={10} />
              <p className="relative z-10 max-w-[180px] -translate-y-1 text-balance font-display text-[21px] font-bold leading-[1.12] tracking-[-0.02em] text-[#23003F]">
                {headlineLines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < headlineLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div className={cn("absolute inset-x-[-6px] top-[116px]", activeIndex === 1 ? "z-40" : "z-20")}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.article
                  key={currentFlow.id}
                  role="button"
                  tabIndex={interactive ? 0 : -1}
                  aria-expanded={activeIndex === 1}
                  aria-label={`${currentFlow.routeTitle}, ${currentFlow.date}. Toca o arrastra hacia arriba para sacarla del bolsillo.`}
                  drag={interactive && !prefersReducedMotion ? "y" : false}
                  dragConstraints={{ top: -82, bottom: 14 }}
                  dragElastic={0.18}
                  dragSnapToOrigin
                  onDragEnd={(e, info) => handleCardDragEnd(1, e, info)}
                  onClick={() => toggleCard(1)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleCard(1);
                    }
                  }}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, rotate: 10, scale: 0.96 }}
                  animate={{ opacity: 1, ...getCardMotion(1, 7.5) }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, rotate: 12, scale: 0.94 }}
                  transition={SPRING_CARD}
                  className={cn(
                    "overflow-hidden rounded-[15px] border-[2.5px] border-white bg-[#FFF7DA] text-[#23003F] shadow-[0_14px_30px_-10px_rgba(35,0,63,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE7A0]",
                    interactive && "cursor-grab active:cursor-grabbing"
                  )}
                >
                  <div className="flex items-center justify-between px-3 pb-1.5 pt-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE7A0] py-0.5 pl-0.5 pr-2.5">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#F94500] text-white">
                        <BrandEmblemSvg className="h-2.5 w-2.5" strokeColor="#FFFFFF" />
                      </span>
                      <span className="text-[10px] font-semibold tabular-nums tracking-tight text-[#23003F]">{currentFlow.date}</span>
                    </div>
                    <MiniAvatarBadge accent="#FFE7A0" />
                  </div>

                  <div className="flex justify-end px-3 pb-1.5">
                    <div className="max-w-[84%] rounded-[10px] rounded-tr-[4px] bg-white px-2.5 py-1.5 text-[9.5px] font-medium leading-[1.32] text-[#23003F] shadow-[0_2px_8px_rgba(35,0,63,0.06)]">
                      {currentFlow.prompt}
                    </div>
                  </div>

                  <div className="bg-[#FFE7A0] px-3 pb-3 pt-1.5">
                    <InteractiveFlowMap
                      note={currentFlow}
                      uid={uid}
                      interactive={interactive && activeIndex === 1}
                      prefersReducedMotion={prefersReducedMotion}
                      activeWaypointId={selectedWaypoints[currentFlow.id] ?? currentFlow.waypoints[2].id}
                      onSelectWaypoint={(wpId) => {
                        playSound("tick");
                        setSelectedWaypoints((prev) => ({ ...prev, [currentFlow.id]: wpId }));
                      }}
                    />
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-[10px] font-bold tracking-tight text-[#23003F]">{currentFlow.routeTitle}</h3>
                        <p className="text-[8.5px] font-medium text-[#5A1A86]">{currentFlow.startPoint}</p>
                      </div>
                      {interactive && activeIndex === 1 && (
                        <span className="text-[7.5px] font-semibold text-[#5A1A86]">Toca los puntos</span>
                      )}
                    </div>
                    <ol className="mt-1.5 space-y-1 text-[8.5px] font-medium leading-[1.28] tabular-nums text-[#23003F]">
                      {currentFlow.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="mt-0.5 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] bg-[#F94500] text-[8px] font-bold text-[#23003F]">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <div
              onClick={() => toggleCard(1)}
              className={cn(
                "absolute inset-x-[3px] bottom-[3px] z-30 h-[84px] rounded-[15px] shadow-[0_-6px_16px_rgba(24,10,42,0.22)]",
                lavenderFlapBgClass,
                interactive && "cursor-pointer"
              )}
            >
              <StitchOverlay className="text-[#E3D9EE]" radius={10} />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#23003F]">
                Automatizaciones
              </span>
              {interactive && (
                <DeckCyclePill
                  index={flowIdx}
                  total={FLOW_DECK.length}
                  tone="lavender"
                  label="Siguiente tarjeta de automatización"
                  onNext={() => {
                    playSound("slide");
                    setFlowIdx((i) => (i + 1) % FLOW_DECK.length);
                  }}
                />
              )}
            </div>
          </div>

          {/* BOLSILLO 3: COPY Y VENTAS */}
          <div
            className={cn(
              "relative h-[432px] w-[80%] max-w-[320px] shrink-0 snap-center rounded-[20px] border-[3px] transition-shadow duration-200 md:w-auto md:max-w-none",
              frameBorderClass,
              activeIndex === 2 ? "z-30" : hoveredIndex === 2 ? "z-20" : "z-10"
            )}
            onMouseEnter={() => interactive && setHoveredIndex(2)}
            onMouseLeave={() => interactive && setHoveredIndex(null)}
          >
            <div className="pointer-events-none absolute inset-x-[3px] top-[3px] h-[168px]">
              <StitchOverlay className={stitchColorClass} radius={11} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[2px] top-[56px] z-0 h-[120px] rotate-[2deg] rounded-[14px] border-2 border-white/80 bg-[#E3D9EE] opacity-80 shadow-xs"
            />
            <div className={cn("absolute inset-x-[-6px] top-[62px]", activeIndex === 2 ? "z-40" : "z-10")}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.article
                  key={currentCopy.id}
                  role="button"
                  tabIndex={interactive ? 0 : -1}
                  aria-expanded={activeIndex === 2}
                  aria-label={`${currentCopy.title}, ${currentCopy.date}. Toca o arrastra hacia arriba para sacarla del bolsillo.`}
                  drag={interactive && !prefersReducedMotion ? "y" : false}
                  dragConstraints={{ top: -82, bottom: 14 }}
                  dragElastic={0.18}
                  dragSnapToOrigin
                  onDragEnd={(e, info) => handleCardDragEnd(2, e, info)}
                  onClick={() => toggleCard(2)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleCard(2);
                    }
                  }}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, rotate: 8, scale: 0.96 }}
                  animate={{ opacity: 1, ...getCardMotion(2, 4.5) }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, rotate: 9, scale: 0.94 }}
                  transition={SPRING_CARD}
                  className={cn(
                    "overflow-hidden rounded-[15px] border-[2.5px] border-white bg-[#F3EEF8] text-[#23003F] shadow-[0_14px_30px_-10px_rgba(35,0,63,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BCACCE]",
                    interactive && "cursor-grab active:cursor-grabbing"
                  )}
                >
                  <div className="flex items-center justify-between px-3 pb-1.5 pt-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D9CCE6] py-0.5 pl-0.5 pr-2.5">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#5A1A86] text-white">
                        <BrandEmblemSvg className="h-2.5 w-2.5" strokeColor="#FFFFFF" />
                      </span>
                      <span className="text-[10px] font-semibold tabular-nums tracking-tight text-[#23003F]">{currentCopy.date}</span>
                    </div>
                    <MiniAvatarBadge accent="#BCACCE" />
                  </div>

                  <div className="flex justify-end px-3 pb-2">
                    <div className="max-w-[84%] rounded-[10px] rounded-tr-[4px] bg-white px-2.5 py-1.5 text-[9.5px] font-medium leading-[1.34] text-[#23003F] shadow-[0_2px_8px_rgba(35,0,63,0.06)]">
                      {currentCopy.prompt}
                    </div>
                  </div>

                  <div className="relative bg-[#D9CCE6] px-3 pb-3.5 pt-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="mb-1 text-[10px] font-bold tracking-tight text-[#23003F]">{currentCopy.title}</h3>
                        <p className="text-[8.8px] font-medium leading-[1.36] text-[#23003F]">
                          {currentCopy.segments.slice(0, 2).map((seg) => {
                            const isLit = highlightedTag === seg.tag;
                            return (
                              <span key={seg.tag} className={cn("rounded-[3px] transition-colors", isLit && "bg-[#FFE7A0] px-0.5")}>
                                {seg.text}
                              </span>
                            );
                          })}
                        </p>
                      </div>
                      <CopySticker kind={currentCopy.sticker} />
                    </div>
                    <p className="mt-1.5 text-[8.8px] font-medium leading-[1.36] tabular-nums text-[#23003F]">
                      <span
                        className={cn(
                          "rounded-[3px] transition-colors",
                          highlightedTag === currentCopy.segments[2].tag && "bg-[#FFE7A0] px-0.5"
                        )}
                      >
                        {currentCopy.segments[2].text}
                      </span>
                    </p>

                    {interactive && activeIndex === 2 && (
                      <div className="mt-2 flex flex-wrap items-center gap-1">
                        {currentCopy.tags.map((tag) => {
                          const active = highlightedTag === tag;
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSound("tick");
                                setHighlightedTag(active ? null : tag);
                              }}
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[8px] font-bold transition-colors",
                                active ? "bg-[#23003F] text-[#FFE7A0]" : "bg-white/70 text-[#23003F] hover:bg-white"
                              )}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <div
              onClick={() => toggleCard(2)}
              className={cn(
                "absolute inset-x-[3px] bottom-[3px] z-20 flex h-[112px] items-center justify-center rounded-[15px] bg-[#BCACCE] px-5 text-center shadow-[0_-6px_16px_rgba(35,0,63,0.16)]",
                interactive && "cursor-pointer"
              )}
            >
              <StitchOverlay className="text-[#E3D9EE]/90" radius={10} />
              <p className="relative z-10 max-w-[140px] text-balance font-display text-[21px] font-bold leading-[1.12] tracking-[-0.02em] text-[#23003F]">
                {subheadlineLines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < subheadlineLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
              <span className="absolute left-4 top-3 z-10 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#23003F]/70">Copy y ventas</span>
              {interactive && (
                <DeckCyclePill
                  index={copyIdx}
                  total={COPY_DECK.length}
                  tone="pink"
                  label="Siguiente tarjeta de copy"
                  onNext={() => {
                    playSound("slide");
                    setHighlightedTag(null);
                    setCopyIdx((i) => (i + 1) % COPY_DECK.length);
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

PocketAssistantCards.displayName = "PocketAssistantCards";

export { PocketAssistantCards, PocketAssistantCards as component, PocketAssistantCards as Component };
export default PocketAssistantCards;
