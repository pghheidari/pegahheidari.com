// The four services. Names, addresses and prices stand only here,
// so the home page and the service pages always show the same price.
export const services = {
  freeSample: {
    name: 'Free sample',
    href: '/services/free-sample/',
    price: 'Free',
    priceNote: 'for one ticket',
  },
  clarityCheck: {
    name: 'Feature Clarity Check',
    href: '/services/feature-clarity-check/',
    price: '$149',
    priceNote: 'fixed price, 2–3 days',
  },
  clarityPack: {
    name: 'Feature Clarity Pack',
    href: '/services/feature-clarity-pack/',
    price: '$950',
    priceNote: 'fixed price, 5–10 working days',
  },
  productOwner: {
    name: 'Part-time product owner',
    href: '/services/part-time-product-owner/',
    price: '$1,200',
    priceNote: 'a month, plus any add-ons',
  },
};
