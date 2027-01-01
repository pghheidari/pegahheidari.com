// The name, the addresses and the menu. Every page reads them from here.
export const site = {
  name: 'Pegah Heidari',
  url: 'https://pegahheidari.com/',
  jobTitle: 'Product Owner',
  linkedin: 'https://www.linkedin.com/in/pegah-heidari/',
  // The public email address. While it is empty, the link "Email" opens the contact page.
  email: '',
};

// "under" marks the menu link of a whole group of pages, for example every service page.
export const menu = [
  { label: 'Services', href: '/#how-i-help', under: '/services/' },
  { label: 'Work', href: '/work/', under: '/work/' },
  { label: 'Blog', href: '/blog/', under: '/blog/' },
  { label: 'About', href: '/about/', under: '/about/' },
  { label: 'Contact', href: '/contact/', under: '/contact/' },
];
