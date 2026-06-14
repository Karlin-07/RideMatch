// Get the user's saved language (default to English if not set yet)
function getCurrentLanguage() {
  return localStorage.getItem('ridematch_language') || 'en';
}

// Get the user's saved country (default to India)
function getCurrentCountry() {
  return localStorage.getItem('ridematch_country') || 'IN';
}

// Apply translations to all elements with a data-i18n attribute
function applyTranslations() {
  const lang = getCurrentLanguage();
  const dict = translations[lang] || translations.en;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

// Convert a USD price to the user's selected currency, formatted nicely
function formatPrice(usdAmount) {
  const country = getCurrentCountry();
  const currency = currencySettings[country] || currencySettings.US;
  const converted = Math.round(usdAmount * currency.rateFromUSD);
  return currency.symbol + converted.toLocaleString();
}

// Run translations as soon as the page loads
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
});
