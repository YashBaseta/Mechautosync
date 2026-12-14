import { motion } from 'framer-motion';
import { Cpu, Database, Layers, Wrench } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ABOUT_CAPABILITIES = [
  {
    code: '01',
    title: 'Custom ERP Development',
    Icon: Layers,
    description:
      'End-to-end ERP software built around your exact manufacturing and business processes—covering Production, Inventory, Purchase, Sales, Job Work & Vendor management, Accounts, and Management Dashboards.',
    terms: ['Custom Modules', 'Web & On-Premise', 'Management BI'],
  },
  {
    code: '02',
    title: 'Existing ERP Customization & Automation',
    Icon: Wrench,
    description:
      'Extend your current ERP without replacing it—add missing modules, approval workflows, custom Excel/PDF reports, email alerts, and SQL, API, Excel, or CAD integrations.',
    terms: ['SQL / API / Excel', 'Approval Workflows', 'Read-Only Safe'],
  },
  {
    code: '03',
    title: 'CAD Automation & Batch Exports',
    Icon: Cpu,
    description:
      'Automate repetitive work in SOLIDWORKS, Siemens Solid Edge, and AutoCAD—batch PDF, STEP, and DXF saving, automatic BOM generation, BOM comparison, title-block updates, and custom tools built to your request.',
    terms: ['Auto PDF / STEP / DXF', 'Auto BOM & Compare', 'SOLIDWORKS & Solid Edge'],
  },
  {
    code: '04',
    title: 'ERP BOM vs. 3D CAD & Custom Web Apps',
    Icon: Database,
    description:
      'Automatically compare ERP BOM part codes, item descriptions, and quantities against 3D CAD assemblies, and launch browser-based portals for order tracking, inventory, and MIS reporting.',
    terms: ['ERP vs 3D CAD Check', 'Custom Web Apps', 'Part Code Audit'],
  },
];

const APPROACH_LIFECYCLE = [
  {
    step: '01',
    title: 'Understand Requirement',
    detail: 'Clarify your operational, ERP workflow, CAD, or reporting objective.',
  },
  {
    step: '02',
    title: 'Review Available Inputs',
    detail: 'Examine existing ERP tables, spreadsheets, CAD assemblies, and data sources.',
  },
  {
    step: '03',
    title: 'Evaluate Feasibility',
    detail: 'Verify technical limits, measurement access, and system permissions.',
  },
  {
    step: '04',
    title: 'Define Scope & Deliverables',
    detail: 'Confirm boundaries, assumptions, and expected outputs upfront.',
  },
  {
    step: '05',
    title: 'Develop & Validate',
    detail: 'Build and review models, automation tools, or data workflows.',
  },
  {
    step: '06',
    title: 'Deliver with Documentation',
    detail: 'Hand over agreed CAD files, reports, and usage documentation.',
  },
];

export default function IntroSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="intro" id="about">
      <div className="wrap">
        {/* Top Editorial Overview Grid */}
        <motion.div
          className="intro-grid"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="intro-rail">
            <div className="eyebrow mono">01 / About MECHAUTOSYNC</div>

            {/* Engineering Architecture Schematic Card */}
            <div className="intro-schematic" aria-hidden="true">
              <div className="intro-schematic-head mono">
                <span>OPERATING MODEL</span>
                <span>CUSTOM ERP + CAD SYNC</span>
              </div>
              <svg viewBox="0 0 300 170" width="100%" height="150" fill="none">
                <rect x="8" y="8" width="284" height="154" stroke="#454A40" strokeDasharray="3 4" />
                <motion.path
                  d="M42 52 H130 V85 H258"
                  stroke="#D5F34A"
                  strokeWidth="1.6"
                  initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: reducedMotion ? 0 : 0.9, ease: 'easeOut' }}
                />
                <motion.path
                  d="M42 118 H130 V85"
                  stroke="#AEB4A3"
                  strokeWidth="1.4"
                  initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: reducedMotion ? 0 : 0.9, delay: 0.12, ease: 'easeOut' }}
                />
                <rect x="20" y="34" width="84" height="34" fill="#171916" stroke="#D5F34A" />
                <text x="62" y="55" textAnchor="middle" fill="#F1F0E9" fontSize="8.5" fontFamily="DM Mono, monospace">
                  CUSTOM ERP
                </text>
                <rect x="20" y="102" width="84" height="34" fill="#171916" stroke="#AEB4A3" />
                <text x="62" y="123" textAnchor="middle" fill="#F1F0E9" fontSize="8.5" fontFamily="DM Mono, monospace">
                  3D CAD / BOM
                </text>
                <rect x="196" y="68" width="84" height="34" fill="#D5F34A" />
                <text x="238" y="89" textAnchor="middle" fill="#171916" fontSize="8.5" fontWeight="700" fontFamily="DM Mono, monospace">
                  UNIFIED OPS
                </text>
                <circle cx="130" cy="85" r="5" fill="#E64E36" />
              </svg>
              <p className="intro-schematic-note">
                We unify customized ERP workflows, existing ERP extensions, and automated
                3D CAD exports into one dependable operational backbone.
              </p>
            </div>
          </div>

          <div className="intro-overview">
            <h2>Custom ERP, CAD Automation &amp; Engineering Software.</h2>
            <p className="intro-lead">
              MECHAUTOSYNC builds practical, customized ERP software and mechanical CAD
              automation for manufacturing businesses—connecting shop-floor operations,
              management reporting, and design engineering into one cohesive workflow.
            </p>
            <p>
              Whether you need a complete Custom ERP designed around production,
              inventory, purchase, sales, job work, and accounts—or want to extend an
              existing ERP with new modules, SQL/API/CAD integrations, dashboards, and
              automated alerts—we develop practical systems around how your team actually
              works.
            </p>
            <p>
              Built from hands-on SOLIDWORKS, Siemens Solid Edge, and AutoCAD engineering
              experience, we also eliminate repetitive CAD tasks with batch PDF/STEP/DXF
              exports, automated BOM comparison, and minimum-time ERP BOM vs. 3D CAD
              part-code verification.
            </p>

            <div className="intro-cta-row">
              <a className="btn" href="#contact">
                DISCUSS YOUR REQUIREMENT <span aria-hidden="true">↗</span>
              </a>
              <span className="mono intro-cta-hint">
                NDA PROTECTED · ON-SITE AHMEDABAD &amp; REMOTE WORLDWIDE
              </span>
            </div>
          </div>
        </motion.div>

        {/* Four Core Capabilities Breakdown */}
        <div className="about-cap-section">
          <div className="about-subhead">
            <div className="eyebrow mono">CORE CAPABILITIES BREAKDOWN</div>
            <span className="mono about-subhead-note">
              FOUR INTEGRATED PRACTICE AREAS
            </span>
          </div>

          <div className="about-cap-grid">
            {ABOUT_CAPABILITIES.map(({ code, title, Icon, description, terms }, idx) => (
              <motion.article
                key={code}
                className="about-cap-card"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  delay: reducedMotion ? 0 : idx * 0.07,
                }}
              >
                <div className="about-cap-top">
                  <span className="about-cap-code mono">{code}</span>
                  <span className="about-cap-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="about-cap-terms">
                  {terms.map((term) => (
                    <span key={term} className="tag">
                      {term}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Realistic Business Approach */}
        <motion.div
          className="about-approach-box"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.5 }}
        >
          <div className="about-approach-head">
            <div>
              <div className="eyebrow mono">PROJECT APPROACH</div>
              <h3>How MECHAUTOSYNC evaluates and delivers work</h3>
            </div>
            <p className="about-approach-disclaimer">
              Project scope depends on technical feasibility, available references,
              measurement access, CAD licensing, and authorised system permissions.
            </p>
          </div>

          <div className="about-approach-grid">
            {APPROACH_LIFECYCLE.map((item, idx) => (
              <motion.div
                key={item.step}
                className="about-approach-step"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  delay: reducedMotion ? 0 : idx * 0.05,
                }}
              >
                <b className="mono">{item.step}</b>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
