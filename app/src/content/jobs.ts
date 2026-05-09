export type Job = {
  id: string
  title: string
  tagline: string
  emoji: string
  youWill: string[]
  niceIf: string[]
  apply: string
}

export const jobs: Job[] = [
  {
    id: 'tester',
    title: 'Tester',
    tagline: 'Break things so the rest of us can pretend it was intentional.',
    emoji: '🧪',
    youWill: [
      'Click every button like it owes you money',
      'Report bugs with screenshots, sass, or both',
      'Celebrate "fixed" after one refresh',
    ],
    niceIf: [
      'You can describe steps to reproduce',
      'You enjoy chaos but respect the craft',
    ],
    apply: 'Join Discord and post "I volunteer as tribute (tester)"',
  },
  {
    id: 'product-designer',
    title: 'Product Designer',
    tagline: 'Make the site look so good people think we planned it.',
    emoji: '🎨',
    youWill: [
      'Improve layouts, spacing, typography, and vibes',
      'Turn "idk" into a UI direction in 10 minutes',
      'Argue (politely) with buttons until they behave',
    ],
    niceIf: [
      'You can do quick mockups (Figma is fine, napkins are valid too)',
      'You like playful brands and clean UI',
    ],
    apply: 'Join Discord and drop a screenshot of something you designed (anything!)',
  },
]
