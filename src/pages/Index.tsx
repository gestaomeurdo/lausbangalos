import React, { useState } from 'react';
import { MadeWithDyad } from "@/components/made-with-dyad";
import Preloader from '@/components/Preloader';
import HeroSection from '@/components/HeroSection';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoaded = () => {
    setIsLoaded(true);
  };

  return (
    <div className="min-h-screen">
      <Preloader onLoaded={handleLoaded} />
      
      {/* Only render content and enable smooth scrolling after preloader finishes */}
      {isLoaded && (
        <SmoothScrollProvider>
          <main className="relative z-10">
            <HeroSection />
            
            {/* Placeholder for subsequent sections (Legacy, Bungalows, Footer) */}
            <div className="h-[200vh] p-10 bg-background text-foreground">
              <div className="max-w-6xl mx-auto pt-40">
                <h2 className="text-6xl md:text-8xl font-serif leading-tight">
                  A Sanctuary Built on the Edge of the Wave.
                </h2>
                <p className="mt-10 text-xl font-sans max-w-3xl">
                  The journey begins where the river meets the ocean. Scroll down to experience the fluid motion.
                </p>
              </div>
            </div>
            
            <MadeWithDyad />
          </main>
        </SmoothScrollProvider>
      )}
    </div>
  );
};

export default Index;