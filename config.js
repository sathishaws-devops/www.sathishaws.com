// Edit these business details. Everything marked placeholder is NOT real.
export const BUSINESS = {
  name: 'Latha Oil Mill',
  whatsappNumber: '910000000000',   // country code + number, no "+" (placeholder)
  phoneDisplay: '+91 00000 00000',  // placeholder
  address: 'Your street address, Town, State – PIN', // placeholder
  hours: 'Mon – Sat: 9:00 am – 6:00 pm (placeholder)',
  mapEmbedUrl: '', // paste a Google Maps "Embed a map" src URL here
  social: { instagram: '#', facebook: '#', youtube: '#' },
}
export const waLink = (product, qty) => {
  const text = `Hello ${BUSINESS.name}, I would like to order:\n${product} – ${qty}\nPlease share the price and availability.`
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`
}
