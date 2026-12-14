import { useState } from 'react';
import Navbar from './components/Navbar';
import { ScrollRulerRail } from './components/ScrollPrimitives';
import HeroSection from './components/HeroSection';
import ErpSolutionsSection from './components/ErpSolutionsSection';
import IntroSection from './components/IntroSection';
import ServicesSection from './components/ServicesSection';
import CadAutomationSection from './components/CadAutomationSection';
import DigitalErpSection from './components/DigitalErpSection';
import SamplePreviewSection from './components/SamplePreviewSection';
import IndustriesSection from './components/IndustriesSection';
import WorkflowSection from './components/WorkflowSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="app-shell" id="top">
      <a className="sr-only" href="#main-content">
        Skip to main content
      </a>

      <Navbar />
      <ScrollRulerRail />

      <main id="main-content">
        <ErpSolutionsSection onSelectService={setSelectedService} />
        <HeroSection />
        <IntroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <CadAutomationSection />
        <DigitalErpSection onSelectService={setSelectedService} />
        <SamplePreviewSection />
        <IndustriesSection />
        <WorkflowSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>

      <Footer />
    </div>
  );
}
