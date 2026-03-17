// src/App.jsx
import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import Sidebar from './components/layout/Sidebar'
import HomeSection from './components/home/HomeSection'
import AboutSection from './components/about/AboutSection'
import AboutUsSection from './components/aboutus/AboutUsSection'
import GallerySection from './components/gallery/GallerySection'
import VendorSection from './components/vendor/VendorSection'
import VisionSection from './components/vision/VisionSection'
import JourneySection from './components/journey/JourneySection'
import PlaceholderPage from './components/pages/PlaceholderPage'
import MediaEventsSection from './components/mediaEvents/MediaEventsSection'
import ServicesSection from './components/services/ServicesSection'
import ContactSection from './components/contactus/ContactSection'
import MediaDetailSection from './components/mediaDetail/MediaDetailSection'

const PLACEHOLDER_PAGES = {
  dashboard: {
    title: 'Dashboard',
    icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
  },
  media: {
    title: 'Media Library',
    icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
  users: {
    title: 'Users',
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
  },
  settings: {
    title: 'Settings',
    icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
  },
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection />
      case 'about':
        return <AboutSection />
      case 'aboutus':
        return <AboutUsSection />
      case 'vision':
        return <VisionSection />
      case 'journey':
        return <JourneySection />
      case 'gallery':
        return <GallerySection />
      case 'contact':
        return <ContactSection />
      // case 'contact':
      //   return <ContactSection />
      case 'vendor':
        return <VendorSection />
      case 'mediaEvents':
        return <MediaEventsSection />
      case 'services':
        return <ServicesSection />
      case 'mediaDetail':
        return <MediaDetailSection />
      default: {
        const page = PLACEHOLDER_PAGES[activeSection]
        if (page) return <PlaceholderPage title={page.title} iconPath={page.icon} />
        return null
      }
    }
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar onToggleSidebar={() => setSidebarOpen((p) => !p)} />
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />
      <main className="pt-16 min-h-screen bg-gray-50">{renderContent()}</main>
    </div>
  )
}

export default App