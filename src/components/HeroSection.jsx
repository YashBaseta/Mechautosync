import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TICKER_ITEMS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function IsometricStudySvg({ reducedMotion }) {
  return (
    <motion.svg
      viewBox="0 0 650 470"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: 350 }}
      animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      role="img"
      aria-label="Isometric mechanical system blueprint study"
    >
      <g stroke="#D5F34A" strokeWidth="1.5" opacity="0.86">
        <path d="M80 335L250 238L510 282L340 383L80 335Z" />
        <path d="M250 238V125L510 169V282M340 383V270L80 222V335" />
        <path d="M80 222L250 125L510 169" />
        <path d="M130 305V257L204 215V263L130 305Z" />
        <path d="M225 250V201L296 160V209L225 250Z" />
        <path d="M320 268V218L391 177V227L320 268Z" />
        <path d="M414 285V236L485 195V244L414 285Z" />
        <path
          d="M155 243L155 171L225 131L225 201M249 201L249 128M343 219L343 145L413 105L413 177"
          opacity="0.65"
        />
        <path d="M80 222L80 170L250 73L510 118L510 169" opacity="0.3" />
        <path d="M250 73V125M510 118V169" opacity="0.3" />
        <circle cx="185" cy="330" r="22" />
        <circle cx="185" cy="330" r="8" />
        <circle cx="435" cy="300" r="22" />
        <circle cx="435" cy="300" r="8" />
      </g>
      <g stroke="#FFFFFF" strokeWidth="1" opacity="0.3">
        <path d="M45 400H570M85 420H525M55 80L540 80" />
        <path d="M105 60V430M540 60V430" strokeDasharray="4 8" />
      </g>
      <g fill="#D5F34A" fontFamily="DM Mono, monospace" fontSize="11">
        <text x="90" y="55">AUTO PDF / STEP / DXF</text>
        <text x="385" y="430">ERP &amp; 3D CAD COMPARE</text>
        <text x="470" y="95">01—04</text>
      </g>
    </motion.svg>
  );
}

export default function HeroSection() {
  const heroRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const copyY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: reducedMotion ? 0 : 0.08 },
    },
  };

  const itemVariants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const repeatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      <section id="home" ref={heroRef} className="hero">
        <div className="wrap hero-grid">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={reducedMotion ? undefined : { y: copyY }}
          >
            <motion.div variants={itemVariants} className="eyebrow mono">
              CAD automation &amp; ERP business solutions
            </motion.div>

            <motion.h1 variants={itemVariants}>
              Automate CAD tasks. <em>Connect your ERP.</em>
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-copy">
              Built by mechanical design engineering expertise, MECHAUTOSYNC automates
              daily repetitive work in SOLIDWORKS, Siemens Solid Edge, and AutoCAD—auto
              saving PDF, STEP, and DXF files, generating and comparing BOMs, verifying
              all ERP BOM part codes against 3D assemblies in minimum time, and building
              customized web applications tailored to your business.
            </motion.p>

            <motion.div variants={itemVariants} className="hero-actions">
              <a className="btn" href="#cad">
                SEE CAD AUTOMATION DETAILS <span aria-hidden="true">↗</span>
              </a>
              <a className="btn secondary" href="#digital">
                ERP &amp; WEB SOLUTIONS <span aria-hidden="true">↗</span>
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-note">
              AUTO PDF / STEP / DXF · AUTO BOM &amp; COMPARE · ERP CODE CHECK · CUSTOM WEB APPS
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            style={reducedMotion ? undefined : { y: stageY }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-art-top">
              <div className="art-label mono">CAD + ERP AUTOMATION / STUDY 001</div>
              <div className="art-index mono">MAS—001 / ENGINEERING</div>
            </div>

            <div className="hero-art-stage">
              <IsometricStudySvg reducedMotion={reducedMotion} />
            </div>

            <div className="hero-art-bottom mono">
              <span>AUTO EXPORTS · AUTO BOM · ERP CODE CHECK</span>
              <span>01 / 04</span>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="ticker" aria-label="Core capabilities ticker">
        <div className="ticker-track">
          {repeatedTicker.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 36 }}
            >
              <span>{item}</span>
              <b aria-hidden="true">✳</b>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
