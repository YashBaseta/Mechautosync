import { useRef } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const OVERVIEW_PILLARS = [
  {
    code: '01',
    title: 'Batch CAD Exports',
    detail: 'Auto PDF drawings, STEP 3D files & laser-ready DXF flat patterns.',
  },
  {
    code: '02',
    title: 'BOM & Code Audit',
    detail: 'Compare 3D CAD assemblies against ERP BOM part codes in seconds.',
  },
  {
    code: '03',
    title: 'Custom Web Portals',
    detail: 'Browser-based order tracking, approval & MIS reporting apps.',
  },
];

function IsometricStudySvg({ reducedMotion }) {
  return (
    <motion.svg
      viewBox="0 0 650 470"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: 320 }}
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

  return (
    <section id="home" ref={heroRef} className="cad-overview-band">
      <div className="wrap cad-overview-grid">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="eyebrow mono">CAD automation &amp; engineering bridge</div>

          <h2>
            Automate CAD tasks. <em>Connect your ERP.</em>
          </h2>

          <p className="cad-overview-copy">
            Built by mechanical design engineering expertise, MECHAUTOSYNC automates
            daily repetitive work in SOLIDWORKS, Siemens Solid Edge, and AutoCAD—auto
            saving PDF, STEP, and DXF files, generating and comparing BOMs, verifying
            all ERP BOM part codes against 3D assemblies in minimum time, and building
            customized web applications tailored to your business.
          </p>

          <div className="cad-overview-pillars">
            {OVERVIEW_PILLARS.map((pillar) => (
              <div key={pillar.code} className="cad-overview-pillar">
                <span className="mono">{pillar.code} /</span>
                <div>
                  <strong>{pillar.title}</strong>
                  <p>{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hero-actions">
            <a className="btn" href="#cad">
              SEE CAD AUTOMATION DETAILS <span aria-hidden="true">↗</span>
            </a>
            <a className="btn secondary" href="#digital">
              ERP &amp; WEB SOLUTIONS <span aria-hidden="true">↗</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-art cad-overview-stage"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="hero-art-top">
            <div className="art-label mono">CAD + ERP AUTOMATION / STUDY 002</div>
            <div className="art-index mono">MAS—CAD / ENGINEERING</div>
          </div>

          <div className="hero-art-stage">
            <IsometricStudySvg reducedMotion={reducedMotion} />
          </div>

          <div className="hero-art-bottom mono">
            <span>AUTO EXPORTS · AUTO BOM · ERP CODE CHECK</span>
            <span>SOLIDWORKS · SOLID EDGE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
