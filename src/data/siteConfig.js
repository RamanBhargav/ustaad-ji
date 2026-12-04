export const siteConfig = {
  businessName: 'Ustaad Ji Non-Veg Tiffin',
  shortName: 'USTAAD JI',
  subBrand: 'NON-VEG TIFFIN',
  badgeText: '100% Homemade Non-Veg Tiffin',
  tagline: 'Cheap food costs more later — invest in real ingredients and honest portions.',
  tone: 'Authentic Homemade Punjabi Non-Veg Food with Premium Quality and Honest Portions.',
  phoneDisplay: '782-882-9492',
  phoneTel: 'tel:+17828829492',
  whatsappNumber: '17828829492', // LAUNCH CHECK: confirm country code (+1) with client
  whatsappMessage:
    'Hello Ustaad Ji Non-Veg Tiffin, I am interested in your monthly tiffin subscription. Please share the menu and subscription details.',
  deliveryWindow: '6:00 PM – 8:00 PM',
  currencySymbol: '$',
  deliveryCharge: '$20 Extra',
  extraRoti: '$1 Each',
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Weekly Menu', href: '#menu' },
    { label: 'Subscription Plans', href: '#plans' },
    { label: 'Contact Us', href: '#contact' },
  ],
};

/**
 * Single helper that builds every WhatsApp link across the site.
 * @param {string} [customMessage]
 * @returns {string}
 */
export function buildWhatsAppUrl(customMessage) {
  const message = customMessage || siteConfig.whatsappMessage;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a plan-specific WhatsApp enquiry URL.
 * @param {string} planName
 * @param {string} priceLabel
 * @returns {string}
 */
export function buildPlanWhatsAppUrl(planName, priceLabel) {
  const msg = `${siteConfig.whatsappMessage} I would like to enquire about the ${planName} (${priceLabel}).`;
  return buildWhatsAppUrl(msg);
}
