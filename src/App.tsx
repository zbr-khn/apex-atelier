import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { VehicleExperience } from './components/experience/VehicleExperience';
import { ServiceIndex } from './components/sections/ServiceIndex';
import { StudioPhilosophy } from './components/sections/StudioPhilosophy';
import { DetailingProcess } from './components/sections/DetailingProcess';
import { BeforeAfter } from './components/sections/BeforeAfter';
import { Gallery } from './components/sections/Gallery';
import { StudioStandards } from './components/sections/StudioStandards';
import { Booking } from './components/sections/Booking';
import { LegalPage } from './components/sections/LegalPage';

type ActiveRoute = 'home' | 'privacy' | 'terms';

function getRouteFromHash(): ActiveRoute {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash === '#privacy') return 'privacy';
  if (window.location.hash === '#terms') return 'terms';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<ActiveRoute>(getRouteFromHash);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(
    null
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = getRouteFromHash();
      setRoute(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleBookService = useCallback((serviceId: string) => {
    setPreselectedServiceId(serviceId);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackHome = useCallback(() => {
    window.history.pushState(null, '', '#');
    setRoute('home');
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen bg-[#08090B] text-[#f4f4f2]">
      <Navbar />

      {route === 'privacy' || route === 'terms' ? (
        <LegalPage type={route} onBack={handleBackHome} />
      ) : (
        <main>
          <VehicleExperience onBookService={handleBookService} />
          <ServiceIndex onBookService={handleBookService} />
          <StudioPhilosophy />
          <DetailingProcess />
          <BeforeAfter />
          <Gallery />
          <StudioStandards />
          <Booking preselectedServiceId={preselectedServiceId} />
        </main>
      )}

      <Footer />
    </div>
  );
}

export default App;
