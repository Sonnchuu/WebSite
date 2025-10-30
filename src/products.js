// Simple product dataset exported as an ES module
// Each product contains: id, name, description, price (number), currency, image, alt
export const products = [
  {
    id: 'p-001',
    name: 'Classic Hoodie',
    description: 'Cozy mid‑weight hoodie with a relaxed fit.',
    price: 99,
    currency: 'USD',
    image: '/images/photo1.jpg',
    alt: 'Classic Hoodie in charcoal',
  },
  {
    id: 'p-002',
    name: 'Everyday Tee',
    description: 'Ultra‑soft cotton tee for everyday comfort.',
    price: 129,
    currency: 'USD',
    image: '/images/photo1.jpg',
    alt: 'Everyday Tee in white',
  },
  {
    id: 'p-003',
    name: 'Lightweight Jacket',
    description: 'Wind‑resistant jacket for layered looks.',
    price: 149,
    currency: 'USD',
    image: '/images/photo1.jpg',
    alt: 'Lightweight Jacket in navy',
  },
  {
    id: 'p-004',
    name: 'Canvas Tote',
    description: 'Sturdy tote with reinforced handles.',
    price: 79,
    currency: 'USD',
    image: '/images/photo1.jpg',
    alt: 'Canvas Tote in natural',
  },
];

export function formatPrice(value, currency = 'USD', locale = 'en-US') {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(
      value
    );
  } catch {
    // Fallback formatting
    return `$${Number(value).toFixed(2)}`;
  }
}
