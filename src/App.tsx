import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ChiefGuestSection } from './components/ChiefGuestSection';
import { DignitariesSection } from './components/DignitariesSection';
import { EventCoordinatorsSection } from './components/EventCoordinatorsSection';
import { RegistrationSection } from './components/RegistrationSection';
import { RoundsSection } from './components/RoundsSection';
import { AnnouncementSection } from './components/AnnouncementSection';
import { CoordinatorsSection } from './components/CoordinatorsSection';
import { ChatbotWidget } from './components/ChatbotWidget';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#04091b] text-slate-100 overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ChiefGuestSection />
        <DignitariesSection />
        <EventCoordinatorsSection />
        <RegistrationSection />
        <RoundsSection />
        <CoordinatorsSection />
        <AnnouncementSection />
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}

export default App;

