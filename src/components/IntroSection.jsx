import { motion } from 'framer-motion';
import { Box, Cpu, Database, Wrench } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ABOUT_CAPABILITIES = [
  {
    code: '01',
    title: 'CAD Automation & Custom Workflows',
    Icon: Cpu,
    description:
      'Automate repetitive work in SOLIDWORKS, Siemens Solid Edge, AutoCAD, and other CAD software—batch PDF, STEP, and DXF saving, automatic BOM generation, BOM comparison, title-block updates, and custom tools built to your request.',
    terms: ['Auto PDF / STEP / DXF', 'Auto BOM & Compare', 'SOLIDWORKS & Solid Edge'],
  },
  {
    code: '02',
    title: 'ERP BOM vs. 3D CAD Code Comparison',
    Icon: Database,
    description:
      'Automatically compare all ERP BOM part codes, item descriptions, units, and quantities against your 3D CAD assembly or drawing BOM within minimum time—catching missing part codes, wrong quantities, and revision gaps before release.',
    terms: ['ERP vs 3D CAD Check', 'Part Code Verification', 'Minimum-Time Audit'],
  },
  {
    code: '03',
    title: 'ERP Automation & Custom Web Apps',
    Icon: Wrench,
    description:
      'Customized browser-based web applications built as per customer requirements (order/workflow tracking, BOM portals, multi-user dashboards), alongside read-only SQL/API/ODBC ERP extraction, Excel/CSV automation, and MIS reporting.',
    terms: ['Custom Web Apps', 'SQL / API / ODBC', 'MIS & Power BI'],
  },
  {
    code: '04',
    title: 'Mechanical Design & Reverse Engineering',
    Icon: Box,
    description:
      'Practical mechanical design engineering support, physical component inspection and measurement, 3D CAD reconstruction, and 2D manufacturing drawings—helping teams when OEM support or drawings are unavailable.',
    terms: ['Mechanical Design', '3D CAD Reconstruction', '2D Drawings'],
  },
];

const APPROACH_LIFECYCLE = [
  {
    step: '01',
    title: 'Understand Requirement',
    detail: 'Clarify the actual machine, CAD, or reporting objective.',
  },
  {
    step: '02',
    title: 'Review Available Inputs',
    detail: 'Examine drawings, physical samples, CAD versions, and data sources.',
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
                <span>CAD + ERP AUTOMATION</span>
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
                  3D CAD / BOM
                </text>
                <rect x="20" y="102" width="84" height="34" fill="#171916" stroke="#AEB4A3" />
                <text x="62" y="123" textAnchor="middle" fill="#F1F0E9" fontSize="8.5" fontFamily="DM Mono, monospace">
                  AUTO EXPORT
                </text>
                <rect x="196" y="68" width="84" height="34" fill="#D5F34A" />
                <text x="238" y="89" textAnchor="middle" fill="#171916" fontSize="8.5" fontWeight="700" fontFamily="DM Mono, monospace">
                  ERP &amp; DATA
                </text>
                <circle cx="130" cy="85" r="5" fill="#E64E36" />
              </svg>
              <p className="intro-schematic-note">
                We connect real mechanical design workflows directly with automated
                exports, BOM checks, and clean ERP data—saving hours per assembly.
              </p>
            </div>
          </div>

          <div className="intro-overview">
            <h2>CAD Automation, Custom Web Apps &amp; ERP Solutions.</h2>
            <p className="intro-lead">
              MECHAUTOSYNC is built from real mechanical design engineering experience—helping
              manufacturing companies and design departments automate repetitive work inside
              SOLIDWORKS, Siemens Solid Edge, AutoCAD, and other CAD software, connect ERP
              data cleanly, and launch customized browser-based web applications.
            </p>
            <p>
              Design engineers lose hours every week manually saving PDF, STEP, and DXF
              files (including sheet-metal flat patterns), typing Bills of Materials into
              Excel, comparing revised BOMs, and cross-checking ERP part codes line by
              line. We turn those manual steps into fast, customized one-click tools built
              around your exact company standards.
            </p>
            <p>
              From automated drawing release packages and minimum-time ERP BOM vs. 3D CAD
              part-code comparison to bespoke browser-based business portals and MIS
              dashboards, MECHAUTOSYNC delivers practical solutions tailored to your team.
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
