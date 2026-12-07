import './App.css'
import Profile from './components/ProfileMenu'
import Portfolio from './components/PortfolioContent'
import MobileProfile from './components/MobileProfile'
import { useState } from 'react';
import ContactModal from './components/ContactModal';

function App() {

  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
   <div className="mx-auto grid max-w-6xl grid-cols-1 gap-0 px-4 pt-6 lg:grid-cols-[280px_1fr] lg:gap-12">

      {/* Desktop profile sidebar */}
      <div className="hidden lg:block">
        <Profile onSendEmail={openContact} />
      </div>

      {/* Mobile profile */}
      <div className="lg:hidden">
        <MobileProfile onSendEmail={openContact} />
      </div>

      {/* Portfolio content */}
      <Portfolio />

      {/* Contact popup */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={closeContact}
      />

    </div>
  );
}

export default App
