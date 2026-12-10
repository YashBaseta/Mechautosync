import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CAD_AUTOMATION_AREAS,
  CAD_DETAILED_MODULES,
  CAD_PLATFORMS,
  SUPPORTED_FORMATS_MATRIX,
} from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function CadAutomationSection() {
  const [selectedArea, setSelectedArea] = useState(CAD_AUTOMATION_AREAS[0]);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="capability" id="cad">
      <div className="wrap">
        <div className="cap-grid">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.55 }}
          >
            <div className="eyebrow mono">03 / CAD automation</div>
            <h2>Automate every repetitive CAD task.</h2>
            <p>
              Built from hands-on mechanical design engineering experience across
              SOLIDWORKS, Siemens Solid Edge, and AutoCAD, MECHAUTOSYNC automates the
              slow daily tasks that keep engineers away from real design work—saving
              PDF, STEP, and DXF files automatically, generating structured BOMs, and
              comparing BOM revisions in seconds.
            </p>
            <p>
              Every tool is customized to your company templates, part-numbering rules,
              folder structure, and customer request—so your team gets exact outputs
              ready for fabrication, laser cutting, purchase, and ERP entry.
            </p>

            <div className="tags">
              {CAD_PLATFORMS.map((platform) => (
                <span key={platform} className="tag">
                  {platform}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="cap-card"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
          >
            <div className="mono" style={{ color: '#6b7065' }}>
              CAD AUTOMATION HIGHLIGHTS / CLICK ANY TOPIC
            </div>

            <div className="big">
              Auto export.
              <br />
              Zero rework.
            </div>

            <div
              className="tags"
              style={{ marginTop: 0 }}
              role="tablist"
              aria-label="CAD automation areas"
            >
              {CAD_AUTOMATION_AREAS.map((area) => {
                const isActive = area.label === selectedArea.label;
                return (
                  <button
                    key={area.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`tag tag--btn ${isActive ? 'tag--active' : ''}`}
                    onClick={() => setSelectedArea(area)}
                  >
                    {area.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedArea.label}
                className="cap-detail-box"
                role="tabpanel"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
              >
                <strong>{selectedArea.label}:</strong> {selectedArea.detail}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Detailed Engineering Deliverables Catalog */}
        <div className="cad-catalog-wrap">
          <div className="cad-catalog-head">
            <div>
              <div className="eyebrow mono">WHAT MECHAUTOSYNC AUTOMATES FOR DESIGN TEAMS</div>
              <h3>Concrete CAD deliverables you can deploy right away</h3>
            </div>
            <p className="cad-catalog-note">
              Designed for mechanical design engineers—clear inputs, automatic execution,
              and manufacturing-ready outputs without changing your CAD workflow.
            </p>
          </div>

          <div className="cad-module-grid">
            {CAD_DETAILED_MODULES.map((mod, idx) => (
              <motion.article
                key={mod.code}
                className="cad-module-card"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : idx * 0.05,
                }}
              >
                <div className="cad-module-code mono">{mod.code}</div>
                <h4>{mod.title}</h4>
                <p className="cad-module-summary">{mod.summary}</p>
                <div className="cad-module-io">
                  <div>
                    <span className="erp-spec-label mono">INPUT</span>
                    <p>{mod.inputs}</p>
                  </div>
                  <div>
                    <span className="erp-spec-label mono">OUTPUT</span>
                    <p>{mod.outputs}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Manual vs Automated Comparison Strip */}
          <div className="cad-compare-strip">
            <div className="cad-compare-col">
              <span className="mono cad-compare-tag">TYPICAL MANUAL WORKFLOW</span>
              <p>
                Open each drawing → File → Save As PDF → Save As DXF → Open 3D model →
                Save STEP → Copy part properties into Excel → Manually compare BOM
                revisions line by line.
              </p>
            </div>
            <div className="cad-compare-col cad-compare-col--auto">
              <span className="mono cad-compare-tag cad-compare-tag--acid">
                MECHAUTOSYNC WORKFLOW
              </span>
              <p>
                Select the assembly or folder → Run one automated tool → Get correctly
                named PDF, STEP &amp; DXF files, formatted Excel BOM, and instant BOM
                comparison in minimum time.
              </p>
            </div>
          </div>

          {/* Supported File Formats & Integrations Matrix */}
          <div className="formats-matrix-wrap">
            <div className="formats-matrix-head">
              <div className="eyebrow mono">SUPPORTED FORMATS &amp; DELIVERABLES</div>
              <span className="mono formats-matrix-note">
                BUILT FOR STANDARD ENGINEERING &amp; MANUFACTURING ENVIRONMENTS
              </span>
            </div>
            <div className="formats-matrix-grid">
              {SUPPORTED_FORMATS_MATRIX.map((group) => (
                <div key={group.category} className="formats-matrix-card">
                  <div className="formats-matrix-title mono">{group.category}</div>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
