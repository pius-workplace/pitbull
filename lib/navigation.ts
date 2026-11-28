export type NavItem = { label: string; href: string };

export const primaryNavigation: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Training', href: '/training' },
  { label: 'Coaches', href: '/coaches' },
  { label: 'Why PITBULL', href: '/why-pitbull' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Membership', href: '/membership' },
  { label: 'Contact', href: '/contact' },
];

export const mobileNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  ...primaryNavigation,
  { label: 'Schedule', href: '/schedule' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Location', href: '/location' },
];

export const footerExplore: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Why PITBULL', href: '/why-pitbull' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Location', href: '/location' },
];

export const footerTrain: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Training', href: '/training' },
  { label: 'Coaches', href: '/coaches' },
  { label: 'Schedule', href: '/schedule' },
  { label: 'Membership', href: '/membership' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
];
