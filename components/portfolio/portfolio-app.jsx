'use client'

import { useState } from 'react'
import Header from './header'
import Footer from './footer'
import HomePage from './pages/home-page'
import ServicesPage from './pages/services-page'
import ProjectsPage from './pages/projects-page'
import AboutPage from './pages/about-page'
import ContactPage from './pages/contact-page'

const PAGES = {
  home: HomePage,
  services: ServicesPage,
  projects: ProjectsPage,
  about: AboutPage,
  contact: ContactPage,
}

export default function PortfolioApp() {
  const [activePage, setActivePage] = useState('home')

  const navigate = (page) => {
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const ActivePage = PAGES[activePage] ?? HomePage

  return (
    <div className="flex min-h-screen flex-col">
      <Header activePage={activePage} onNavigate={navigate} />
      <main key={activePage} className="page-enter flex-1">
        <ActivePage onNavigate={navigate} />
      </main>
      <Footer onNavigate={navigate} />
    </div>
  )
}
