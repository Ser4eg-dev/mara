import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout.jsx'
import AboutPage from './pages/AboutPage.jsx'
import AnalyticsPage from './pages/AnalyticsPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import JoinPage from './pages/JoinPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import PartnershipPage from './pages/PartnershipPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import VacancyPage from './pages/VacancyPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="news" element={<Navigate to="/join" replace />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="join/:slug" element={<VacancyPage />} />
          <Route path="recruiting" element={<Navigate to="/join" replace />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<Navigate to="/blog" replace />} />
          <Route path="stories" element={<Navigate to="/blog" replace />} />
          <Route path="partnership" element={<PartnershipPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
