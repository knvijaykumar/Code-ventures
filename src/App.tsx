import { Navbar } from './components/Navbar';
import { RocketIntro } from './components/RocketIntro';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ChiefGuestSection } from './components/ChiefGuestSection';
import { DignitariesSection } from './components/DignitariesSection';
import { EventCoordinatorsSection } from './components/EventCoordinatorsSection';
import { RegistrationSection } from './components/RegistrationSection';
import { FaqSection } from './components/FaqSection';
import { RoundsSection } from './components/RoundsSection';
import { AnnouncementSection } from './components/AnnouncementSection';
import { CoordinatorsSection } from './components/CoordinatorsSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#04091b] text-slate-100 overflow-x-hidden">
      <RocketIntro />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ChiefGuestSection />
        <DignitariesSection />
        <EventCoordinatorsSection />
        <RegistrationSection />
        <FaqSection />
        <RoundsSection />
        <CoordinatorsSection />
        <AnnouncementSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

