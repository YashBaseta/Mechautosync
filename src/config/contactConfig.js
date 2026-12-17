/**
 * MECHAUTOSYNC Contact & Integration Configuration
 *
 * Replace the placeholder values below with verified official MECHAUTOSYNC
 * business contact details before deploying to production.
 */
export const contactConfig = {
  brandName: 'MECHAUTOSYNC',
  tagline: 'CAD Automation & ERP Solutions',
  location: 'Ahmedabad, India',

  // Replace with official enquiry email (e.g. 'contact@mechautosync.com')
  enquiryEmail: 'info@mechautosync.in',

  // Replace with digits only including country code (e.g. '9198XXXXXXXX') to enable direct WhatsApp links
  whatsappNumber: '',

  // Optional human-readable phone display string when verified
  phoneDisplay: '+91 9316927856',

  // Fast (~300ms) Web3Forms access key (get a free key at https://web3forms.com for info@mechautosync.in)
  web3formsAccessKey: 'b12ddd2a-323a-42d9-9ba8-1e9e2c92b4dc',

  // Fallback direct form submission endpoint (FormSubmit AJAX forwards directly to enquiryEmail;
  // replace with Web3Forms, Formspree, or a custom backend URL anytime)
  enquiryApiEndpoint: 'https://formsubmit.co/ajax/info@mechautosync.in',
};

export function isEmailConfigured() {
  return (
    Boolean(contactConfig.enquiryEmail) &&
    contactConfig.enquiryEmail !== 'YOUR-EMAIL@example.com' &&
    contactConfig.enquiryEmail.includes('@')
  );
}

export function isPhoneConfigured() {
  const digits = String(contactConfig.phoneDisplay || '').replace(/\D/g, '');
  return digits.length >= 7;
}

export function getPhoneHref() {
  const raw = String(contactConfig.phoneDisplay || '').trim();
  if (!isPhoneConfigured()) return '';
  const cleaned = raw.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export function isWhatsAppConfigured() {
  const digits = String(contactConfig.whatsappNumber || '').replace(/\D/g, '');
  return digits.length >= 10;
}

export function getWhatsAppUrl(prefillText = '') {
  const digits = String(contactConfig.whatsappNumber || '').replace(/\D/g, '');
  if (digits.length < 10) return '';
  const query = prefillText ? `?text=${encodeURIComponent(prefillText)}` : '';
  return `https://wa.me/${digits}${query}`;
}
