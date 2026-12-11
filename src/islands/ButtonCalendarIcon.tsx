import { useEffect, useRef, useState } from 'react';
import { CalendarCheck } from '../components/animate-ui/icons/hugeicons/calendar-check';

/**
 * Animate UI's Hugeicons CalendarCheck, played by the whole button rather
 * than only by the 16px icon. `animateOnHover` listens on the icon itself,
 * which is far too small a target on a button, so this passes `animate`
 * and flips it from the nearest `.btn`: a mouse entering, or keyboard focus.
 * A touch never plays it (a finger cannot leave), matching the library.
 */
export default function ButtonCalendarIcon() {
  const mark = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const btn = mark.current?.closest<HTMLElement>('.btn');
    if (!btn) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return;
    const enter = (e: PointerEvent) => e.pointerType === 'mouse' && setOn(true);
    const leave = () => setOn(false);
    const focus = () => btn.matches(':focus-visible') && setOn(true);
    btn.addEventListener('pointerenter', enter);
    btn.addEventListener('pointerleave', leave);
    btn.addEventListener('focus', focus);
    btn.addEventListener('blur', leave);
    return () => {
      btn.removeEventListener('pointerenter', enter);
      btn.removeEventListener('pointerleave', leave);
      btn.removeEventListener('focus', focus);
      btn.removeEventListener('blur', leave);
    };
  }, []);

  return (
    <span ref={mark} style={{ display: 'contents' }}>
      <CalendarCheck size={16} animate={on} />
    </span>
  );
}
