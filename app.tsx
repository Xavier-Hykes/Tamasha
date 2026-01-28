
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ChatButton from './components/ChatButton';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Navbar scrolled={scrolled} onOpenBooking={() => setIsBookingOpen(true)} />
      
      <main>
        <section id="home">
          <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        </section>

        <section id="about" className="py-20 bg-[#0a0a0a]">
          <Stats />
          <About />
        </section>

        <section id="menu" className="py-20 bg-[#111111]">
          <Menu />
        </section>

        <section id="reviews" className="py-20 bg-[#0a0a0a]">
          <Reviews />
        </section>

        <section id="contact" className="py-20 bg-[#111111]">
          <Contact />
        </section>
      </main>

      <Footer />
      <ChatButton />
      
      {isBookingOpen && <BookingModal onClose={() => setIsBookingOpen(false)} />}
    </div>
  );
};

export default App;
