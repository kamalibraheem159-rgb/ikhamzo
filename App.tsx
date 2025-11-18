
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Packages from './components/Packages';
import HowItWorks from './components/HowItWorks';
import DashboardMockup from './components/DashboardMockup';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

const App: React.FC = () => {
  return (
    <div className="bg-brand-dark min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Packages />
        <HowItWorks />
        <DashboardMockup />
        <Testimonials />
        <BookingForm />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default App;
