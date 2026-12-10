import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function ServicesSection({ onSelectService }) {
  const reducedMotion = usePrefersReducedMotion();

  const handleRowClick = (cap) => {
    onSelectService?.(cap.serviceValue);
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="services" id="services">
      <div className="wrap">
        <motion.div
          className="section-head"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div>
            <div className="eyebrow mono">02 / What we do</div>
            <h2>
              Four core services.
              <br />
              Built for real engineering teams.
            </h2>
          </div>
          <p>
            Clear, practical automation and engineering solutions—designed so every
            manufacturer and design engineer immediately sees how we save time.
          </p>
        </motion.div>

        <div className="service-list">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.no}
              className="service"
              role="button"
              tabIndex={0}
              onClick={() => handleRowClick(cap)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleRowClick(cap);
                }
              }}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.48,
                delay: reducedMotion ? 0 : idx * 0.08,
              }}
            >
              <div className="service-no">{cap.no}</div>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <div className="service-arrow" aria-hidden="true">↗</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
