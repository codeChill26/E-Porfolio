import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  className?: string;
  children: ReactNode;
}

function shouldSkipReveal(): boolean {
  if (typeof window === 'undefined') return true;
  if (!('IntersectionObserver' in window)) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Reveal({ className = '', children }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(shouldSkipReveal);

  useEffect(() => {
    if (revealed) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        setRevealed(true);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '120px 0px' });

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  const classes = [className, 'reveal', revealed ? '' : 'pending'].filter(Boolean).join(' ');

  return (
    <div ref={ref} className={classes}>
      {children}
    </div>
  );
}

