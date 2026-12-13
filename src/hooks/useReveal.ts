import { useEffect, useRef, useState } from 'react';

/** True once the referenced element has entered (or neared) the viewport. */
export function useInView<T extends HTMLElement>(margin = '200px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, margin]);
  return { ref, inView };
}

/** Cycles through phrases with a typing effect. Respects reduced motion. */
export function useTypewriter(words: string[], speed = 55, hold = 1800) {
  const [text, setText] = useState(words[0] ?? '');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    let len = words[0].length;
    let deleting = true;
    let timer: number;
    const tick = () => {
      const word = words[i];
      if (deleting) {
        len -= 1;
        if (len <= 0) {
          deleting = false;
          i = (i + 1) % words.length;
        }
      } else {
        len += 1;
        if (len >= words[i].length) {
          setText(words[i]);
          deleting = true;
          timer = window.setTimeout(tick, hold);
          return;
        }
      }
      setText((deleting ? word : words[i]).slice(0, Math.max(len, 0)));
      timer = window.setTimeout(tick, deleting ? speed / 2 : speed);
    };
    timer = window.setTimeout(tick, hold);
    return () => window.clearTimeout(timer);
  }, [words, speed, hold]);
  return text;
}
