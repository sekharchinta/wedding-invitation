import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { CoupleSection } from './sections/CoupleSection';
import { StorySection } from './sections/StorySection';
import { CountdownSection } from './sections/CountdownSection';
import { EventsSection } from './sections/EventsSection';
import { GallerySection } from './sections/GallerySection';
import { VenueSection } from './sections/VenueSection';
import { ClosingSection } from './sections/ClosingSection';
import { AdminGalleryPage } from './pages/AdminGalleryPage';

function isAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/admin' || window.location.hash === '#/admin';
}

export function App() {
  if (isAdminRoute()) {
    return (
      <MotionConfig reducedMotion="user">
        <AdminGalleryPage />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-wine focus:px-5 focus:py-2.5 focus:text-xs focus:font-medium focus:uppercase focus:tracking-widest focus:text-ivory"
        >
          Skip to invitation
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <CoupleSection />
          <StorySection />
          <CountdownSection />
          <EventsSection />
          <GallerySection />
          <VenueSection />
        </main>

        <ClosingSection />
      </div>
    </MotionConfig>
  );
}

export default App;
