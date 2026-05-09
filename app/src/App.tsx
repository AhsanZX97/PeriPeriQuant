import { Route, Routes } from 'react-router-dom'
import { PageLayout } from '@/components/layout/page-layout'
import { HomePage } from '@/pages/home'
import { AboutPage } from '@/pages/about'
import { TeamPage } from '@/pages/team'
import { CareersPage } from '@/pages/careers'
import { ContactPage } from '@/pages/contact'
import { FAQPage } from '@/pages/faq'
import { LegalIshPage } from '@/pages/legal-ish'
import { NotFoundPage } from '@/pages/not-found'

export default function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="legal-ish" element={<LegalIshPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
