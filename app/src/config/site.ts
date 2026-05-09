export const siteConfig = {
  name: "Pepe's Peri Peri Quant",
  shortName: 'PPP Quant',
  tagline: 'Quant vibes. Peri-peri energy. Surprisingly clickable.',
  discordUrl: 'https://discord.gg/pepes-peri-peri-quant',
  contactEmail: 'gm@pppquant.lol',
  navLinks: [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/team', label: 'Team' },
    { to: '/careers', label: 'Careers' },
    { to: '/contact', label: 'Contact' },
    { to: '/faq', label: 'FAQ' },
  ],
} as const

export type NavLink = (typeof siteConfig.navLinks)[number]
