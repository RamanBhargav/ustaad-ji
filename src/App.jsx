import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { WeeklyMenu } from './components/WeeklyMenu';
import { SubscriptionPlans } from './components/SubscriptionPlans';
import { FoodGallery } from './components/FoodGallery';
import { DeliveryInfo } from './components/DeliveryInfo';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <div className="min-h-screen flex flex-col bg-[#04382B] text-[#FFF1D4] overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#EFCF78] focus:text-[#04382B] focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero />
          <AboutUs />
          <WhyChooseUs />
          <WeeklyMenu />
          <SubscriptionPlans />
          <HowItWorks />
          <FoodGallery />
          <DeliveryInfo />
          <ContactSection />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
