/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EclipseHomeShowcase from './components/EclipseHomeShowcase';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import LocationSection from './components/LocationSection';
import AboutSection from './components/AboutSection';
import QRModal from './components/QRModal';
import Footer from './components/Footer';
import SafeImage from './components/SafeImage';

import { TESTIMONIALS } from './data/menu';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [menuCategory, setMenuCategory] = useState<
    'todos' | 'entradas' | 'fondos' | 'bebidas' | 'postres'
  >('todos');

  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [preSelectedDish, setPreSelectedDish] = useState<string>('');
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleReservarConPlato = (dishName: string) => {
    setPreSelectedDish(dishName);
    setActiveSection('reservas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVerCartaFromHero = () => {
    setActiveSection('carta');
    setMenuCategory('todos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNuestraHistoriaFromHero = () => {
    setActiveSection('nosotros');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'carta':
        return (
          <motion.div
            key="carta-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <MenuSection
              categoryFilter={menuCategory}
              setCategoryFilter={setMenuCategory}
              onReservarConPlato={handleReservarConPlato}
            />
          </motion.div>
        );
      case 'reservas':
        return (
          <motion.div
            key="reservas-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <ReservationSection
              preSelectedDish={preSelectedDish}
              clearPreSelectedDish={() => setPreSelectedDish('')}
            />
          </motion.div>
        );
      case 'ubicacion':
        return (
          <motion.div
            key="ubicacion-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <LocationSection />
          </motion.div>
        );
      case 'nosotros':
        return (
          <motion.div
            key="nosotros-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <AboutSection />
          </motion.div>
        );
      case 'inicio':
      default:
        return (
          <motion.div
            key="inicio-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Eclipse Home: Central Timeline Story + Chef + Circular Rotating Text Menu Portal + Gallery Strip */}
            <EclipseHomeShowcase
              onDiscoverMore={handleNuestraHistoriaFromHero}
              onOpenMenu={handleVerCartaFromHero}
              onSelectGalleryDish={() => handleVerCartaFromHero()}
            />

            {/* Curated Recomendados & Menú del Día Showcase */}
            <MenuSection
              homeMode
              categoryFilter={menuCategory}
              setCategoryFilter={setMenuCategory}
              onReservarConPlato={handleReservarConPlato}
              onOpenFullMenu={handleVerCartaFromHero}
            />

            {/* Testimonials Editorial Carousel */}
            <section className="py-24 px-[5%] bg-[#131417] border-t border-[#6a6a6a]">
              <div className="max-w-3xl mx-auto text-center">
                <Quote className="text-[#9b9b9b] size-8 mx-auto mb-8" />

                <div className="min-h-[180px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={testimonialIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35 }}
                      className="space-y-8"
                    >
                      <p className="font-display text-[20px] sm:text-[26px] italic leading-[1.5] text-white">
                        {TESTIMONIALS[testimonialIndex].quote}
                      </p>

                      <div className="flex flex-col items-center">
                        <div className="size-16 rounded-full overflow-hidden border border-[#6a6a6a] mb-3 bg-[#1b1d22]">
                          <SafeImage
                            alt={TESTIMONIALS[testimonialIndex].author}
                            src={TESTIMONIALS[testimonialIndex].image}
                            className="w-full h-full object-cover"
                            fallbackLabel={TESTIMONIALS[testimonialIndex].author}
                          />
                        </div>
                        <h5 className="font-display text-[17px] text-white">
                          {TESTIMONIALS[testimonialIndex].author}
                        </h5>
                        <p className="text-[#9b9b9b] text-[12px] uppercase tracking-widest mt-1">
                          {TESTIMONIALS[testimonialIndex].role}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex justify-center gap-2.5 mt-10">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setTestimonialIndex(idx)}
                      aria-label={`Ver testimonio ${idx + 1}`}
                      className={`h-1.5 transition-all duration-300 cursor-pointer ${
                        idx === testimonialIndex ? 'bg-white w-8' : 'bg-[#6a6a6a] w-3 hover:bg-[#9b9b9b]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#131417] text-white selection:bg-white/20 selection:text-white font-sans flex flex-col justify-between">
      <div>
        <Navbar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          setMenuCategory={setMenuCategory}
          openQRModal={() => setQrModalOpen(true)}
        />

        <main>
          <Hero
            activeSection={activeSection}
            onVerCartaClick={handleVerCartaFromHero}
            onNuestraHistoriaClick={handleNuestraHistoriaFromHero}
          />
          <AnimatePresence mode="wait">{renderActiveSection()}</AnimatePresence>
        </main>
      </div>

      <Footer
        setActiveSection={setActiveSection}
        setMenuCategory={setMenuCategory}
        openQRModal={() => setQrModalOpen(true)}
      />

      <QRModal isOpen={qrModalOpen} onClose={() => setQrModalOpen(false)} />
    </div>
  );
}
