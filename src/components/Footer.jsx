import { ArrowUp, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './Navbar';

const CURRENT_YEAR = new Date().getFullYear();

const PRIMARY_LINKS = [
  { href: '#erp-solutions', label: 'Custom ERP' },
  { href: '#erp-customization', label: 'ERP Customization' },
  { href: '#cad', label: 'CAD Automation' },
  { href: '#digital', label: 'ERP & Web Apps' },
];

const RESOURCE_LINKS = [
  { href: '#samples', label: 'Demo Outputs' },
  { href: '#industries', label: 'Industries' },
  { href: '#method', label: 'Approach' },
  { href: '#faq', label: 'FAQ' },
];

const STACK_TAGS = [
  'SOLIDWORKS',
  'SOLID EDGE',
  'AUTOCAD',
  'PDF / STEP / DXF',
  'BOM & ERP SYNC',
  'CUSTOM WEB APPS',
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand-col">
            <BrandLogo light />
            <p className="foot-summary">
              Engineering-grade CAD automation, BOM comparison, ERP part-code
              verification, and custom web applications built for manufacturing teams.
            </p>
            <div className="foot-status-pill mono">
              <span className="foot-status-dot" aria-hidden="true" />
              <ShieldCheck size={13} aria-hidden="true" />
              <span>NDA-PROTECTED REMOTE &amp; ON-SITE SUPPORT</span>
            </div>
          </div>

          <nav className="foot-col" aria-label="Footer navigation">
            <div className="foot-col-title mono">01 / NAVIGATION</div>
            <ul className="foot-link-list">
              {PRIMARY_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} className="foot-link-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="foot-col" aria-label="Deliverables and methodology">
            <div className="foot-col-title mono">02 / CAPABILITIES</div>
            <ul className="foot-link-list">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} className="foot-link-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="foot-stack-bar" aria-label="Supported platforms and outputs">
          <span className="foot-stack-label mono">SUPPORTED STACK</span>
          <div className="foot-stack-tags">
            {STACK_TAGS.map((tag) => (
              <span key={tag} className="foot-stack-tag mono">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="foot-bottom">
          <div className="foot-copyright mono">
            © {CURRENT_YEAR} MECHAUTOSYNC · CAD AUTOMATION &amp; ERP SOLUTIONS
          </div>

          <a className="foot-top-btn mono" href="#top" aria-label="Back to top">
            <span>BACK TO TOP</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
