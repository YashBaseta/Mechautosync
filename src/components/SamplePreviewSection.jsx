import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DEMO_OUTPUT_TABS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function getCellBadgeClass(text) {
  const val = String(text).toUpperCase();
  if (
    val === 'EXPORTED' ||
    val === 'MATCHED' ||
    val === '100% MATCHED' ||
    val === 'IN FABRICATION' ||
    val === 'LASER CUTTING'
  ) {
    return 'demo-badge demo-badge--ok';
  }
  if (val.includes('MISSING') || val.includes('MISMATCH') || val === 'REMOVED') {
    return 'demo-badge demo-badge--warn';
  }
  if (val === 'ADDED' || val.includes('QTY CHANGED') || val.includes('REV UPDATED') || val === 'PENDING CHECK') {
    return 'demo-badge demo-badge--accent';
  }
  return '';
}

export default function SamplePreviewSection() {
  const [activeId, setActiveId] = useState(DEMO_OUTPUT_TABS[0].id);
  const reducedMotion = usePrefersReducedMotion();
  const activeTab = DEMO_OUTPUT_TABS.find((t) => t.id === activeId) || DEMO_OUTPUT_TABS[0];

  return (
    <section className="demo-section" id="samples">
      <div className="wrap">
        <div className="demo-head">
          <div>
            <div className="eyebrow mono">SAMPLE OUTPUT PREVIEWS // ILLUSTRATIVE DEMO DATA</div>
            <h2>See what MECHAUTOSYNC actually delivers.</h2>
          </div>
          <p className="demo-head-note">
            Click any module below to preview sample tables showing real-world CAD
            exports, BOM revision diffs, ERP part-code checks, and custom web tracking
            screens (using illustrative dummy data).
          </p>
        </div>

        <div className="demo-tabs" role="tablist" aria-label="Sample automation output previews">
          {DEMO_OUTPUT_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`demo-tab-btn mono ${isActive ? 'demo-tab-btn--active' : ''}`}
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            className="demo-window"
            role="tabpanel"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          >
            <div className="demo-window-bar">
              <div>
                <strong>{activeTab.title}</strong>
                <span>{activeTab.subtitle}</span>
              </div>
              <span className="demo-pill mono">DEMO PREVIEW</span>
            </div>

            <div className="demo-table-scroll">
              <table className="demo-table">
                <thead>
                  <tr>
                    {activeTab.columns.map((col) => (
                      <th key={col} className="mono">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeTab.rows.map((row, rowIdx) => (
                    <tr key={`${activeTab.id}-${rowIdx}`}>
                      {row.map((cell, cellIdx) => {
                        const badgeClass = getCellBadgeClass(cell);
                        return (
                          <td
                            key={`${activeTab.id}-${rowIdx}-${cellIdx}`}
                            className={cellIdx === 0 ? 'mono demo-code-cell' : ''}
                          >
                            {badgeClass ? (
                              <span className={`${badgeClass} mono`}>{cell}</span>
                            ) : (
                              cell
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="demo-window-foot mono">
              <span>{activeTab.footnote}</span>
              <span className="demo-swipe-hint">SWIPE TABLE TO VIEW ALL COLUMNS →</span>
              <span>SAMPLE DATA ONLY · NDA PROTECTED FOR CLIENT FILES</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
