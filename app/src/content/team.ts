import folker from '@/assets/folker.jpg'
import ahsan from '@/assets/ahsan.jpg'
import dawood from '@/assets/dawood.jpg'

export type TeamMember = {
  id: string
  name: string
  role: string
  bio: string
  photo: string
  accent: 'red' | 'yellow'
}

export const team: TeamMember[] = [
  {
    id: 'folker',
    name: 'Folker',
    role: 'CEO',
    bio: 'Sets the vision. Sets the vibes. Sets "to the moon" as the quarterly objective.',
    photo: folker,
    accent: 'red',
  },
  {
    id: 'ahsan',
    name: 'AhsanDeGreat',
    role: 'CTO',
    bio: 'Vibe codes at unsafe speeds and somehow it still looks clean.',
    photo: ahsan,
    accent: 'yellow',
  },
  {
    id: 'dawood',
    name: 'Dawood',
    role: 'CFO',
    bio: 'Counts the numbers. Counts the wins. Counts the "just one more feature" requests.',
    photo: dawood,
    accent: 'red',
  },
]
