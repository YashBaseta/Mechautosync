import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  Database,
  Factory,
  Gauge,
  LayoutDashboard,
  Puzzle,
  Receipt,
  ShoppingCart,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  CUSTOM_ERP_MODULES,
  ERP_CUSTOMIZATION_CAPABILITIES,
  ERP_PROCESS_STEPS,
} from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const MODULE_ICONS = {
  factory: Factory,
  boxes: Boxes,
  shopping: ShoppingCart,
  users: Users,
  wrench: Wrench,
  receipt: Receipt,
  chart: LayoutDashboard,
  puzzle: Puzzle,
  barChart: BarChart3,
  database: Database,
  workflow: Workflow,
  gauge: Gauge,
};

const ERP_TICKER_ITEMS = [
  'CUSTOM ERP DEVELOPMENT',
  'PRODUCTION & INVENTORY MANAGEMENT',
  'PURCHASE, SALES & JOB WORK',
  'EXISTING ERP CUSTOMIZATION & AUTOMATION',
  'SQL, API, EXCEL & CAD INTEGRATION',
  'MANAGEMENT DASHBOARDS & BI REPORTS',
];

function ErpArchitectureSvg({ reducedMotion }) {
  return (
    <motion.svg
      viewBox="0 0 650 470"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: 350 }}
      animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      role="img"
      aria-label="Custom ERP and existing ERP integration architecture blueprint"
    >
      {/* Background reference frame */}
      <g stroke="#FFFFFF" strokeWidth="1" opacity="0.24">
        <path d="M55 72H595M55 398H595" />
        <path d="M95 52V418M555 52V418" strokeDasharray="4 7" />
        <line x1="325" y1="68" x2="325" y2="402" strokeDasharray="3 6" />
        <line x1="80" y1="235" x2="570" y2="235" strokeDasharray="3 6" />
      </g>

      {/* Connector buses from peripheral ERP modules to central core */}
      <g stroke="#D5F34A" strokeWidth="1.4" opacity="0.72" strokeDasharray="5 5">
        <path d="M185 130L275 192" />
        <path d="M465 130L375 192" />
        <path d="M160 235H245" />
        <path d="M490 235H405" />
        <path d="M185 340L275 278" />
        <path d="M465 340L375 278" />
      </g>

      {/* Central Isometric ERP Core Stack */}
      <g stroke="#D5F34A" strokeWidth="1.8">
        <path d="M325 148L415 195L325 242L235 195L325 148Z" fill="rgba(213, 243, 74, 0.1)" />
        <path d="M235 195V232L325 279L415 232V195" />
        <path d="M235 232V268L325 315L415 268V232" opacity="0.72" />
        <line x1="325" y1="242" x2="325" y2="315" />
      </g>

      {/* Six Module Nodes */}
      <g stroke="#D5F34A" strokeWidth="1.4" fill="rgba(23, 25, 22, 0.85)">
        <rect x="82" y="96" width="124" height="44" />
        <rect x="444" y="96" width="124" height="44" />
        <rect x="64" y="213" width="116" height="44" />
        <rect x="470" y="213" width="116" height="44" />
        <rect x="82" y="330" width="124" height="44" />
        <rect x="444" y="330" width="124" height="44" />
      </g>

      {/* Labels */}
      <g fill="#D5F34A" fontFamily="DM Mono, monospace" fontSize="10.5" letterSpacing="1">
        <text x="98" y="122">01 PRODUCTION</text>
        <text x="462" y="122">02 INVENTORY</text>
        <text x="80" y="239">03 PURCHASE</text>
        <text x="488" y="239">04 SALES</text>
        <text x="98" y="356">05 JOB WORK</text>
        <text x="462" y="356">06 ACCOUNTS</text>
      </g>

      <g fill="#FFFFFF" fontFamily="DM Mono, monospace" fontSize="10" textAnchor="middle">
        <text x="325" y="199" fill="#D5F34A" fontWeight="600">CUSTOM ERP CORE</text>
        <text x="325" y="264" opacity="0.82">SQL · API · CAD SYNC</text>
      </g>
    </motion.svg>
  );
}

export default function ErpSolutionsSection({ onSelectService }) {
  const reducedMotion = usePrefersReducedMotion();

  const handleDiscuss = (serviceValue) => {
    onSelectService?.(serviceValue);
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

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

  const repeatedTicker = [...ERP_TICKER_ITEMS, ...ERP_TICKER_ITEMS];

  return (
    <div className="erp-showcase-wrapper" id="erp-solutions">
      {/* HOME PAGE HERO FOR CUSTOM ERP & EXISTING ERP CUSTOMIZATION */}
      <section className="hero erp-hero">
        <div className="wrap hero-grid">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="eyebrow mono">
              Custom ERP development &amp; existing ERP automation
            </motion.div>

            <motion.h1 variants={itemVariants} className="erp-hero-title">
              ERP Designed Around <em>Your Business.</em>
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-copy">
              Every business has different working processes. MECHAUTOSYNC develops
              customized ERP software around your actual operational workflows—and
              extends existing ERP systems with new modules, management dashboards,
              SQL/API/CAD integration, and automated workflows.
            </motion.p>

            <motion.div variants={itemVariants} className="hero-actions">
              <button
                type="button"
                className="btn"
                onClick={() => handleDiscuss('Custom ERP Development')}
              >
                DISCUSS YOUR ERP REQUIREMENT <span aria-hidden="true">↗</span>
              </button>
              <a className="btn secondary" href="#erp-modules">
                EXPLORE ERP MODULES <span aria-hidden="true">↗</span>
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-note">
              PRODUCTION · INVENTORY · PURCHASE · SALES · JOB WORK · ACCOUNTS · EXISTING ERP EXTENSION
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-art-top">
              <div className="art-label mono">CUSTOM ERP + AUTOMATION / STUDY 001</div>
              <div className="art-index mono">MAS—ERP / WORKFLOW</div>
            </div>

            <div className="hero-art-stage">
              <ErpArchitectureSvg reducedMotion={reducedMotion} />
            </div>

            <div className="hero-art-bottom mono">
              <span>CUSTOM ERP · MODULE EXTENSIONS · BI DASHBOARDS</span>
              <span>01 / 07</span>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="ticker" aria-label="ERP capabilities ticker">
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

      {/* SERVICE 1: CUSTOM ERP DEVELOPMENT (Light Sage Editorial Band) */}
      <section className="erp-custom-band" id="erp-modules">
        <div className="wrap">
          <motion.div
            className="erp-band-head"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: reducedMotion ? 0 : 0.55 }}
          >
            <div>
              <div className="eyebrow mono">SERVICE 01 / CUSTOM ERP DEVELOPMENT</div>
              <h2>
                ERP Designed Around Your Business.{' '}
                <em>Not the Other Way Around.</em>
              </h2>
            </div>
            <div className="erp-band-copy-col">
              <p>
                Every business has different working processes. MECHAUTOSYNC develops
                customized ERP software based on your actual business requirements,
                operational workflows and management needs.
              </p>
              <div className="erp-band-meta mono">
                <span>7 CORE MODULES</span>
                <span>WEB &amp; ON-PREMISE</span>
                <span>ROLE-BASED ACCESS</span>
              </div>
            </div>
          </motion.div>

          <div className="erp-modules-header mono">
            <span>ERP MODULES &amp; CAPABILITIES</span>
            <span>TAILORED TO YOUR OPERATIONS</span>
          </div>

          <div className="erp-modules-grid">
            {CUSTOM_ERP_MODULES.map((mod, idx) => {
              const Icon = MODULE_ICONS[mod.icon] || Factory;
              return (
                <motion.article
                  key={mod.code}
                  className="erp-module-card"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.42,
                    delay: reducedMotion ? 0 : idx * 0.045,
                  }}
                >
                  <div className="erp-module-top">
                    <span className="erp-module-code mono">{mod.code} /</span>
                    <span className="erp-module-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3>{mod.title}</h3>
                  <ul className="erp-module-list">
                    {mod.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}

            <motion.article
              className="erp-module-card erp-module-card--summary"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.42,
                delay: reducedMotion ? 0 : 0.32,
              }}
            >
              <div className="erp-module-top">
                <span className="erp-module-code mono">08 / ARCHITECTURE</span>
                <span className="erp-summary-badge mono">CUSTOM BUILT</span>
              </div>
              <h3>Built around your shop floor &amp; team</h3>
              <p className="erp-summary-copy">
                Start with the exact modules you need today—production, inventory,
                purchase, job work, or accounts—and scale without paying for unused
                off-the-shelf bloat.
              </p>
              <button
                type="button"
                className="erp-card-btn mono"
                onClick={() => handleDiscuss('Custom ERP Development')}
              >
                <span>SCOPE YOUR CUSTOM ERP</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </motion.article>
          </div>
        </div>
      </section>

      {/* SERVICE 2: EXISTING ERP CUSTOMIZATION & AUTOMATION (Dark Horizontal Spec-Ledger Band) */}
      <section className="erp-extend-band" id="erp-customization">
        <div className="wrap">
          <motion.div
            className="erp-extend-intro"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reducedMotion ? 0 : 0.55 }}
          >
            <div className="erp-extend-intro-main">
              <div className="eyebrow mono" style={{ color: '#d5f34a' }}>
                SERVICE 02 / EXISTING ERP CUSTOMIZATION &amp; AUTOMATION
              </div>
              <h2>
                Your ERP Has Limitations?{' '}
                <em>Let&apos;s Extend Its Capabilities.</em>
              </h2>
              <p>
                Already using ERP software but missing important features? MECHAUTOSYNC
                helps manufacturing companies customize existing ERP systems, automate
                repetitive activities, develop additional modules and connect external
                applications.
              </p>
            </div>

            <div className="erp-bridge-bar" aria-label="ERP extension architecture">
              <div className="erp-bridge-node">
                <span className="mono">01 / CURRENT SYSTEM</span>
                <strong>Existing ERP &amp; Databases</strong>
              </div>
              <span className="erp-bridge-arrow mono" aria-hidden="true">
                ──►
              </span>
              <div className="erp-bridge-node erp-bridge-node--accent">
                <span className="mono">02 / EXTENSION LAYER</span>
                <strong>Custom Modules, SQL / API &amp; CAD Sync</strong>
              </div>
              <span className="erp-bridge-arrow mono" aria-hidden="true">
                ──►
              </span>
              <div className="erp-bridge-node">
                <span className="mono">03 / OUTCOME</span>
                <strong>Automated Reports, Alerts &amp; BI</strong>
              </div>
            </div>
          </motion.div>

          <div className="erp-modules-header erp-modules-header--dark mono">
            <span>CUSTOMIZATION CAPABILITIES // 01—05</span>
            <span>EXTEND WITHOUT REPLACING YOUR CORE ERP</span>
          </div>

          <div className="erp-extend-ledger">
            {ERP_CUSTOMIZATION_CAPABILITIES.map((cap, idx) => {
              const Icon = MODULE_ICONS[cap.icon] || Puzzle;
              return (
                <motion.article
                  key={cap.code}
                  className="erp-ledger-row"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    delay: reducedMotion ? 0 : idx * 0.05,
                  }}
                >
                  <div className="erp-ledger-left">
                    <div className="erp-ledger-meta">
                      <span className="erp-extend-code mono">{cap.code} //</span>
                      <span className="erp-extend-icon" aria-hidden="true">
                        <Icon size={16} strokeWidth={1.8} />
                      </span>
                    </div>
                    <h3>{cap.title}</h3>
                  </div>

                  <ul className="erp-ledger-points">
                    {cap.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>

          <div className="erp-extend-action-strip">
            <div className="erp-extend-action-copy">
              <span className="erp-extend-pill mono">READ-ONLY SAFE INTEGRATION</span>
              <p>
                Keep your existing ERP license—connect SQL, APIs, Excel, and CAD into
                automated dashboards and approval workflows without disrupting daily work.
              </p>
            </div>
            <button
              type="button"
              className="erp-extend-btn mono"
              onClick={() => handleDiscuss('Existing ERP Customization & Automation')}
            >
              <span>EXTEND YOUR EXISTING ERP</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>

          {/* HOW WE WORK — 4-Step ERP Process */}
          <div className="erp-process-wrap">
            <div className="erp-process-head">
              <div>
                <div className="eyebrow mono" style={{ color: '#d5f34a' }}>
                  HOW WE WORK
                </div>
                <h3>Structured 4-step ERP delivery</h3>
              </div>
              <span className="mono erp-process-sub">
                WORKFLOW AUDIT → GAP MAPPING → BUILD → DEPLOYMENT
              </span>
            </div>

            <div className="erp-process-grid">
              {ERP_PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.code}
                  className="erp-process-step"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    delay: reducedMotion ? 0 : idx * 0.07,
                  }}
                >
                  <b className="mono">{step.code}</b>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CUSTOMER CALL TO ACTION */}
          <motion.div
            className="erp-cta-banner"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
          >
            <div className="erp-cta-copy">
              <span className="erp-cta-kicker mono">
                CUSTOM ERP &amp; AUTOMATION CONSULTATION
              </span>
              <h3>Let&apos;s Build the ERP Your Business Actually Needs.</h3>
              <p>
                Whether you need a completely customized ERP or want to improve your
                existing ERP, MECHAUTOSYNC helps develop practical software solutions
                around your business operations.
              </p>
            </div>

            <button
              type="button"
              className="erp-cta-action mono"
              onClick={() => handleDiscuss('Custom ERP Development')}
            >
              <span>DISCUSS YOUR ERP REQUIREMENT</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
