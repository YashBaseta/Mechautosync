import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const RULER_SECTIONS = [
  { id: 'erp-solutions', code: '01', label: 'CUSTOM ERP' },
  { id: 'erp-customization', code: '02', label: 'ERP EXTEND' },
  { id: 'home', code: '03', label: 'OVERVIEW' },
  { id: 'about', code: '04', label: 'ABOUT' },
  { id: 'services', code: '05', label: 'SERVICES' },
  { id: 'cad', code: '06', label: 'CAD' },
  { id: 'digital', code: '07', label: 'ERP APPS' },
  { id: 'samples', code: '08', label: 'DEMO' },
  { id: 'industries', code: '09', label: 'IND' },
  { id: 'method', code: '10', label: 'METHOD' },
  { id: 'faq', code: '11', label: 'FAQ' },
  { id: 'contact', code: '12', label: 'CONTACT' },
];

export function ScrollRulerRail() {
  const [activeId, setActiveId] = useState('erp-solutions');
  const [percent, setPercent] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const elements = RULER_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentSection =
    RULER_SECTIONS.find((s) => s.id === activeId) || RULER_SECTIONS[0];

  return (
    <aside
      className="scroll-ruler-rail"
      aria-label="Section scroll progress indicator"
    >
      <div className="scroll-ruler-badge">
        <span>{currentSection.code}</span>
        <strong>{currentSection.label}</strong>
      </div>

      <div className="scroll-ruler-track">
        <motion.div
          className="scroll-ruler-fill"
          style={reducedMotion ? { scaleY: percent / 100 } : { scaleY: smoothProgress }}
        />
        {RULER_SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`scroll-ruler-tick ${isActive ? 'scroll-ruler-tick--active' : ''}`}
              title={`${sec.code} ${sec.label}`}
              aria-label={`Jump to ${sec.label}`}
            />
          );
        })}
      </div>

      <span className="scroll-ruler-pct">{String(percent).padStart(2, '0')}%</span>
    </aside>
  );
}
