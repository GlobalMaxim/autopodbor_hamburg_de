'use client';

import { useEffect, useRef, type PointerEvent } from 'react';

const BRANDS = [
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Porsche',
  'Volkswagen',
  'Tesla',
  'Volvo',
  'Toyota'
];

// повторы, чтобы одна половина ленты была шире любого экрана — бесшовная петля
const ROW = Array.from({ length: 6 }, () => BRANDS).flat();

// за сколько секунд лента сама проезжает одну половину
const LOOP_SECONDS = 90;
// насколько быстро инерция после отпускания возвращается к обычной скорости (секунды)
const EASE_SECONDS = 0.5;
const MAX_FLING = 4000; // px/с

// лента едет сама, но её можно потянуть пальцем или мышью в любую сторону (пасхалка)
export default function BrandMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  // offset — сдвиг влево в px, velocity — px/с; в ref, чтобы не перерисовывать React на каждом кадре
  const motion = useRef({ offset: 0, velocity: 0, dragging: false, lastX: 0, lastTime: 0 });

  const move = (delta: number) => {
    const track = trackRef.current;
    const width = (track?.firstElementChild as HTMLElement | null)?.offsetWidth;
    if (!track || !width) return;
    const m = motion.current;
    m.offset = (((m.offset + delta) % width) + width) % width;
    track.style.transform = `translate3d(${-m.offset}px, 0, 0)`;
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let previous: number | null = null;
    let raf = 0;

    const tick = (now: number) => {
      const dt = previous === null ? 0 : Math.min((now - previous) / 1000, 0.05);
      previous = now;
      const m = motion.current;
      const width = (trackRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
      if (!m.dragging) {
        const base = reduced.matches ? 0 : width / LOOP_SECONDS;
        m.velocity = reduced.matches ? 0 : base + (m.velocity - base) * Math.exp(-dt / EASE_SECONDS);
        move(m.velocity * dt);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(motion.current, { dragging: true, velocity: 0, lastX: e.clientX, lastTime: e.timeStamp });
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (!m.dragging) return;
    const delta = m.lastX - e.clientX;
    const dt = (e.timeStamp - m.lastTime) / 1000;
    move(delta);
    if (dt > 0) m.velocity = Math.max(-MAX_FLING, Math.min(MAX_FLING, delta / dt));
    m.lastX = e.clientX;
    m.lastTime = e.timeStamp;
  };

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (!m.dragging) return;
    m.dragging = false;
    // палец постоял перед отпусканием — инерции нет
    if (e.timeStamp - m.lastTime > 80) m.velocity = 0;
  };

  return (
    // touch-pan-y: вертикальный свайп по ленте по-прежнему скроллит страницу
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onLostPointerCapture={onPointerEnd}
      className="relative max-w-full cursor-grab touch-pan-y select-none overflow-hidden border-b border-line bg-surface py-6 active:cursor-grabbing"
    >
      {/* затухание по краям — только у названий: маска на всём блоке стирала и белый фон, сквозь него проступало фото из hero */}
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-12 pr-12">
              {ROW.map((b, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="whitespace-nowrap text-lg font-semibold tracking-tight text-muted/60"
                >
                  {b}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
