import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import {
  contactConfig,
  getPhoneHref,
  getWhatsAppUrl,
  isEmailConfigured,
  isPhoneConfigured,
  isWhatsAppConfigured,
} from '../config/contactConfig';
import { BrandLogo } from './Navbar';

const CURRENT_YEAR = new Date().getFullYear();

const PRIMARY_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#cad', label: 'CAD Automation' },
  { href: '#digital', label: 'ERP & Web Apps' },
];

const RESOURCE_LINKS = [
  { href: '#samples', label: 'Demo Outputs' },
  { href: '#reverse', label: 'Design & Drawing' },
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
  const emailReady = isEmailConfigured();
  const phoneReady = isPhoneConfigured();
  const phoneHref = phoneReady ? getPhoneHref() : '';
  const whatsappReady = isWhatsAppConfigured();
  const whatsappUrl = whatsappReady
    ? getWhatsAppUrl('Hello MECHAUTOSYNC, we would like to discuss a CAD/ERP automation requirement.')
    : '';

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

          <div className="foot-col foot-contact-col">
            <div className="foot-col-title mono">03 / STUDIO &amp; CONTACT</div>
            <div className="foot-location">
              <MapPin size={14} className="foot-location-icon" aria-hidden="true" />
              <div>
                <strong>Ahmedabad, Gujarat, India</strong>
                <span>Remote support across India &amp; worldwide</span>
              </div>
            </div>

            {phoneReady && (
              <a className="foot-direct-link" href={phoneHref}>
                <Phone size={13} className="foot-direct-icon" aria-hidden="true" />
                <span>{contactConfig.phoneDisplay}</span>
              </a>
            )}

            {emailReady && (
              <a className="foot-direct-link" href={`mailto:${contactConfig.enquiryEmail}`}>
                <Mail size={13} className="foot-direct-icon" aria-hidden="true" />
                <span>{contactConfig.enquiryEmail}</span>
              </a>
            )}

            {whatsappReady && (
              <a
                className="foot-direct-link"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>WhatsApp Support</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}

            <a className="foot-cta mono" href="#contact">
              <span>START A PROJECT BRIEF</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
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

          <a className="foot-top-btn mono" href="#home" aria-label="Back to top">
            <span>BACK TO TOP</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
