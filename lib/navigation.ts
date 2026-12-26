export type NavItem = { label: string; href: string }

export const mainNav: NavItem[] = [
  { label: 'Equipment', href: '/equipment' },
  { label: 'Consumables', href: '/consumables' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Service', href: '/service' },
  { label: 'About', href: '/about' },
]

export const companyNav: NavItem[] = [
  { label: 'About Biocare', href: '/about' },
  { label: 'Articles', href: '/insights' },
  { label: 'Contact and showroom', href: '/contact' },
]

export const legalNav: NavItem[] = [
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]
