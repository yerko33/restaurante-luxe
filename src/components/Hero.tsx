/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_IMAGE, MENU_ITEMS } from '../data/menu';
import { EclipseStar } from './EclipseIcons';
import SafeImage from './SafeImage';

interface HeroProps {
  activeSection: string;
  onVerCartaClick: () => void;
  onNuestraHistoriaClick: () => void;
}

const ARCH_IMAGES = [
  HERO_IMAGE,
  MENU_ITEMS[0].image,
  MENU_ITEMS[4].image,
  MENU_ITEMS[11].image,
];

const LEFT_HERO_CARDS = [
  {
    image: MENU_ITEMS[0].image,
    label: '3 Estrellas Michelin',
    offsetClass: 'lg:mr-28 xl:mr-44 lg:translate-y-14',
  },
  {
    image: MENU_ITEMS[1].image,
    label: 'Chef Alexander Sterling',
    offsetClass: 'lg:mr-2',
  },
  {
    image: MENU_ITEMS[3].image,
    label: 'Desde 2001 · Zona Rosa',
    offsetClass: 'lg:mr-20 xl:mr-32',
  },
];

const RIGHT_HERO_CARDS = [
  {
    image: MENU_ITEMS[11].image,
    label: 'Coctelería de Autor',
    offsetClass: 'lg:ml-28 xl:ml-44 lg:translate-y-14',
  },
  {
    image: MENU_ITEMS[6].image,
    label: 'Cocina de Vanguardia',
    offsetClass: 'lg:ml-2',
  },
  {
    image: MENU_ITEMS[8].image,
    label: 'Alta Repostería',
    offsetClass: 'lg:ml-16 xl:ml-28',
  },
];

const SUBPAGE_HEADERS: Record<string, { title: string; subtitle: string }> = {
  carta: {
    title: 'La Carta',
    subtitle: 'Selección curada de platos de autor, maridajes y postres artesanales.',
  },
  reservas: {
    title: 'Reservas',
    subtitle: 'Planifica tu velada en nuestro salón, terraza, cava privada o barra.',
  },
  ubicacion: {
    title: 'Ubicación & Horarios',
    subtitle: 'Av. Las Lomas 123, Zona Rosa, Ciudad de México.',
  },
  nosotros: {
    title: 'Sobre LUXE',
    subtitle: 'Más de dos décadas celebrando el fuego, el tiempo y el origen.',
  },
};

export default function Hero({
  activeSection,
  onVerCartaClick,
  onNuestraHistoriaClick,
}: HeroProps) {
  const [archIndex, setArchIndex] = useState(0);

  useEffect(() => {
    if (activeSection !== 'inicio') return;
    const timer = setInterval(() => {
      setArchIndex((prev) => (prev + 1) % ARCH_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activeSection]);

  if (activeSection !== 'inicio') {
    const sub = SUBPAGE_HEADERS[activeSection] || SUBPAGE_HEADERS.carta;
    return (
      <section className="relative bg-[#131417] border-b border-[#6a6a6a] pt-36 pb-20 px-[5%] overflow-hidden text-center">
        <div className="absolute inset-0 z-0 opacity-30">
          <SafeImage
            src={HERO_IMAGE}
            alt={sub.title}
            className="w-full h-full object-cover"
            fallbackLabel={sub.title}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#131417]/75 via-[#131417]/60 to-[#131417]" />
        </div>

        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <h1 className="font-display text-[40px] sm:text-[54px] leading-[1.25] text-white font-normal">
            {sub.title}
          </h1>
          <p className="text-[#dcdcdc] text-[15px] mt-4 max-w-lg mx-auto">{sub.subtitle}</p>

          {/* Eclipse Scroll-Icon Line + Falling Star */}
          <div className="w-full h-14 flex flex-col items-center justify-center relative mt-8">
            <div className="w-[1px] h-14 bg-[#6a6a6a]" />
            <motion.div
              animate={{ y: [-12, 12, -12], opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
              className="absolute bg-[#131417] p-1"
            >
              <EclipseStar className="size-4 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="section-hero relative min-h-[100dvh] bg-[#131417] border-b border-[#6a6a6a] pt-28 pb-10 px-[5%] overflow-hidden flex items-end">
      <div className="max-w-[90rem] mx-auto w-full relative">
        {/* Centered Arch Background Showcase (Eclipse Signature Motif) */}
        <div className="hidden lg:flex justify-center items-end absolute inset-0 pointer-events-none">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center items-end w-full h-full"
          >
            {/* Outer Arch Hairline Frame */}
            <div className="absolute bottom-0 w-[21.5rem] h-[64vh] max-h-[600px] border border-[#6a6a6a] rounded-t-[20rem]" />

            {/* Inner Arch Image Cyclotron */}
            <div className="relative w-[19.5rem] h-[58vh] max-h-[540px] rounded-t-[20rem] overflow-hidden bg-[#1b1d22]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={archIndex}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={ARCH_IMAGES[archIndex]}
                    alt="Experiencia LUXE Restaurante"
                    className="w-full h-full object-cover"
                    fallbackLabel="LUXE Restaurante"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#131417]/85 via-[#131417]/40 to-[#131417]/25" />
            </div>
          </motion.div>
        </div>

        {/* 3-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-end relative z-10">
          {/* Left Staggered Editorial Photo Stack */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col items-end gap-7"
          >
            {LEFT_HERO_CARDS.map((card, idx) => (
              <div
                key={idx}
                className={`border border-[#6a6a6a] p-3 relative bg-[#131417]/80 ${card.offsetClass}`}
              >
                <div className="w-28 xl:w-32 aspect-square overflow-hidden opacity-65 hover:opacity-100 transition-opacity duration-300">
                  <SafeImage
                    src={card.image}
                    alt={card.label}
                    className="w-full h-full object-cover"
                    fallbackLabel={card.label}
                  />
                </div>
                <div className="flex items-center gap-2 mt-1.5 ml-6 whitespace-nowrap">
                  <EclipseStar className="size-3 text-white shrink-0" />
                  <span className="text-[11px] uppercase tracking-wider text-[#dcdcdc]">
                    {card.label}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Center Arch Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-end text-center py-12 lg:pb-12"
          >
            {/* Mobile Arch Visual */}
            <div className="lg:hidden w-56 h-72 rounded-t-[14rem] border border-[#6a6a6a] p-2 mb-8">
              <div className="w-full h-full rounded-t-[14rem] overflow-hidden relative">
                <SafeImage
                  src={ARCH_IMAGES[archIndex]}
                  alt="LUXE Restaurante"
                  className="w-full h-full object-cover"
                  fallbackLabel="LUXE Restaurante"
                />
                <div className="absolute inset-0 bg-[#131417]/35" />
              </div>
            </div>

            <h1
              className="font-display text-[32px] sm:text-[44px] xl:text-[54px] leading-[1.2] text-white font-normal"
              style={{ textWrap: 'balance' }}
            >
              El sabor que estabas buscando, a solo un{' '}
              <span className="italic">clic</span> de distancia
            </h1>

            <p className="text-[15px] text-[#dcdcdc] leading-[1.6] max-w-md mx-auto mt-5 mb-7">
              Descubre la perfecta armonía entre técnicas ancestrales y vanguardia culinaria en un ambiente diseñado exclusivamente para inspirar los sentidos.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onVerCartaClick}
                className="px-7 py-3 bg-white text-[#131417] hover:bg-[#dcdcdc] text-[13px] font-semibold uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap"
              >
                Ver La Carta
              </button>
              <button
                type="button"
                onClick={onNuestraHistoriaClick}
                className="px-7 py-3 border border-[#6a6a6a] text-white hover:border-white text-[13px] uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap"
              >
                Nuestra Historia
              </button>
            </div>
          </motion.div>

          {/* Right Staggered Editorial Photo Stack */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col items-start gap-7"
          >
            {RIGHT_HERO_CARDS.map((card, idx) => (
              <div
                key={idx}
                className={`border border-[#6a6a6a] p-3 relative bg-[#131417]/80 ${card.offsetClass}`}
              >
                <div className="w-28 xl:w-32 aspect-square overflow-hidden opacity-65 hover:opacity-100 transition-opacity duration-300">
                  <SafeImage
                    src={card.image}
                    alt={card.label}
                    className="w-full h-full object-cover"
                    fallbackLabel={card.label}
                  />
                </div>
                <div className="flex items-center gap-2 mt-1.5 ml-6 whitespace-nowrap">
                  <EclipseStar className="size-3 text-white shrink-0" />
                  <span className="text-[11px] uppercase tracking-wider text-[#dcdcdc]">
                    {card.label}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
