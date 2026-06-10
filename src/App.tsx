import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedToursSection } from './components/FeaturedToursSection';
import { WhyUsSection } from './components/WhyUsSection';
import { TourCategoriesSection } from './components/TourCategoriesSection';
import { BookingProcessSection } from './components/BookingProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-background text-text">
      <Header />
      <main>
        <HeroSection />
        <FeaturedToursSection />
        <WhyUsSection />
        <TourCategoriesSection />
        <BookingProcessSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
