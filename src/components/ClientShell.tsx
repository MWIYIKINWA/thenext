'use client';

import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import GoToTop from '@/components/GoToTop';
import useBlockMouseEvents from '@/components/restrictMouseClicks';
import LoadingScreen from '@/components/LoadingScreen';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const minLoadTime = setTimeout(() => setIsLoading(false), 2000);
    
    AOS.init({ 
      duration: 800, 
      once: true, 
      mirror: false, 
      offset: 120,
      // For better Next.js compatibility
      startEvent: 'DOMContentLoaded',
      initClassName: 'aos-init',
      animatedClassName: 'aos-animate',
    });

    return () => clearTimeout(minLoadTime);
  }, []);

  useBlockMouseEvents();

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <>
      <GoToTop />
      {children}
    </>
  );
}