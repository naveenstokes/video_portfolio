import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import CursorGlow from './components/CursorGlow'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import SocialLinksSection from './components/SocialLinksSection'
import VideoPortfolio from './components/VideoPortfolio'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#070709] text-[#f4f3ef]">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <VideoPortfolio />
        <AboutSection />
        <SocialLinksSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
