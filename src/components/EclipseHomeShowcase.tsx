/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GALLERY_IMAGES, HERO_IMAGE, MENU_ITEMS } from '../data/menu';
import { EclipseStar } from './EclipseIcons';
import SafeImage from './SafeImage';

interface EclipseHomeShowcaseProps {
  onDiscoverMore: () => void;
  onOpenMenu: () => void;
  onSelectGalleryDish: (index: number) => void;
}

export default function EclipseHomeShowcase({
  onDiscoverMore,
  onOpenMenu,
  onSelectGalleryDish,
}: EclipseHomeShowcaseProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end center'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* SECTION 1: Timeline Story & Chef (.section-about-home) */}
      <section ref={timelineRef} className="bg-[#131417] px-[5%] relative">
        <div className="max-w-[90rem] mx-auto relative flex flex-col items-center">
          {/* Central Vertical Hairline Progress Axis */}
          <div
            className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#6a6a6a]"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-[#dcdcdc]"
            />
          </div>

          {/* Row 1: About LUXE */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_8rem_1fr] items-center gap-10 lg:gap-0 pt-20">
            {/* Left Image + Frosted Circular CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="w-full aspect-[5/4] overflow-hidden bg-[#1b1d22]">
                <SafeImage
                  src={HERO_IMAGE}
                  alt="Salón minimalista de LUXE Restaurante"
                  className="w-full h-full object-cover"
                  fallbackLabel="Sobre LUXE"
                />
              </div>

              <button
                type="button"
                onClick={onDiscoverMore}
                className="absolute -bottom-8 left-4 sm:left-6 size-32 sm:size-36 rounded-full border border-[#9b9b9b] bg-white/[0.06] hover:bg-white/[0.14] backdrop-blur-md flex items-center justify-center text-center text-white text-[12px] uppercase tracking-widest leading-relaxed transition-colors cursor-pointer"
              >
                <span>
                  Descubrir
                  <br />
                  más
                </span>
              </button>
            </motion.div>

            {/* Center Sticky Star */}
            <div className="hidden lg:flex justify-center h-full">
              <div className="sticky top-[50vh] h-6 bg-[#131417] flex items-center justify-center shadow-[0_0_0_1.5rem_#131417]">
                <EclipseStar className="size-5 text-white" />
              </div>
            </div>

            {/* Right Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="pt-8 lg:pt-0 lg:pl-4"
            >
              <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.3] text-white font-normal mb-6">
                Sobre LUXE
              </h2>
              <p className="text-[#dcdcdc] text-[16px] leading-[1.65]">
                Fundado en 2001, LUXE nació bajo una única y tajante consigna: desafiar las barreras tradicionales del sabor. Lo que solía ser una pequeña casona familiar enclavada en las colinas se transformó en un santuario minimalista de alta cocina, donde cada plato rinde tributo a las bondades de la tierra.
              </p>
            </motion.div>
          </div>

          {/* Row 2: The Chef */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_8rem_1fr] items-center gap-10 lg:gap-0 pt-24 pb-12">
            {/* Left Chef Bio + Signature */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 lg:order-1 lg:pr-4"
            >
              <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.3] text-white font-normal mb-6">
                El Chef
              </h2>
              <p className="text-[#dcdcdc] text-[16px] leading-[1.65] mb-5">
                Nuestras técnicas abrazan desde la fermentación artesanal de legados prehispánicos hasta las sutilezas de la cocina molecular contemporánea, bajo la dirección del Chef Ejecutivo Alexander Sterling.
              </p>
              <p className="text-[#dcdcdc] text-[16px] leading-[1.65] italic mb-6">
                "El respeto pulcro por los ciclos y estaciones de la semilla es lo que permite al comensal conectarse con la verdadera e inalterada naturaleza del sabor."
              </p>

              {/* Inline Calligraphic Signature */}
              <div className="w-40 text-white/85">
                <svg viewBox="0 0 220 64" fill="none" className="w-full h-auto" aria-label="Firma Chef Alexander Sterling">
                  <path
                    d="M12 46C24 22 36 8 42 8C48 8 34 44 46 44C58 44 68 24 78 24C84 24 76 42 88 42C102 42 114 14 128 14C138 14 120 44 134 44C146 44 158 28 172 28C184 28 176 40 208 32"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M28 52C74 48 130 46 196 47"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Center Sticky Star */}
            <div className="hidden lg:flex justify-center h-full order-2">
              <div className="sticky top-[50vh] h-6 bg-[#131417] flex items-center justify-center shadow-[0_0_0_1.5rem_#131417]">
                <EclipseStar className="size-5 text-white" />
              </div>
            </div>

            {/* Right Arch + Overlapping Square Detail Photo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative order-1 lg:order-3"
            >
              <div className="w-[74%] aspect-[3/4] rounded-t-[20rem] overflow-hidden bg-[#1b1d22]">
                <SafeImage
                  src={MENU_ITEMS[6].image}
                  alt="Alta cocina del Chef Alexander Sterling"
                  className="w-full h-full object-cover"
                  fallbackLabel="Magret de Canard"
                />
              </div>

              <div className="w-[46%] aspect-square border border-[#6a6a6a] p-2 bg-[#131417] absolute right-0 bottom-8 shadow-2xl">
                <SafeImage
                  src={MENU_ITEMS[1].image}
                  alt="Detalle culinario de autor"
                  className="w-full h-full object-cover"
                  fallbackLabel="Tártaro de Atún"
                />
              </div>
            </motion.div>
          </div>

          {/* Closing Axis Star */}
          <div className="hidden lg:flex justify-center py-6 relative z-10">
            <div className="bg-[#131417] p-3">
              <EclipseStar className="size-5 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Circular Rotating Text Portal (.section-menu-home) */}
      <section className="bg-[#131417] px-[5%] py-16 sm:py-24">
        <div className="max-w-[30rem] mx-auto">
          <button
            type="button"
            onClick={onOpenMenu}
            className="w-full aspect-square border border-[#6a6a6a] rounded-full flex items-center justify-center relative group cursor-pointer"
          >
            {/* Rotating Circular Text Ring SVG */}
            <svg
              viewBox="0 0 360 360"
              className="inset-0 w-full h-full absolute animate-eclipse-spin pointer-events-none text-[#dcdcdc]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="eclipse-circle-text-path"
                  d="M 180, 180 m -148, 0 a 148,148 0 1,1 296,0 a 148,148 0 1,1 -296,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="11.5"
                letterSpacing="4.5"
                className="font-sans uppercase"
              >
                <textPath href="#eclipse-circle-text-path" startOffset="0%" textLength="912">
                  NUESTRA CARTA · ALTA COCINA · LUXE · NUESTRA CARTA · ALTA COCINA · LUXE ·
                </textPath>
              </text>
            </svg>

            {/* Centered Round Dish Photo Inside the Text Ring */}
            <div className="w-[62%] aspect-square rounded-full overflow-hidden relative bg-[#1b1d22] border border-[#6a6a6a]/70 shadow-2xl">
              <SafeImage
                src={MENU_ITEMS[4].image}
                alt="Explorar La Carta de LUXE"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                fallbackLabel="La Carta"
              />
              <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors duration-300" />
              <span className="absolute inset-0 z-10 flex items-center justify-center font-display text-[28px] sm:text-[36px] text-white text-center px-4 pointer-events-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                La Carta
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* SECTION 3: Full-Bleed Continuous Leftward Gallery Strip (.section-gallery) */}
      <section className="border-y border-[#6a6a6a] bg-[#131417] overflow-hidden">
        <div className="animate-gallery-marquee">
          {[0, 1].map((copyIdx) =>
            GALLERY_IMAGES.map((img, idx) => {
              const dishNames = [
                'Wagyu A5 Parrillado',
                'Tártaro de Atún Aleta Azul',
                'Burrata de Búfala & Oro',
                'Risotto de Trufa Negra',
                'Salmón Glaseado',
                'Magret de Canard',
                'Volcán de Pistacho',
                'Cóctel Esencia de Oro',
              ];
              const dishLabel = dishNames[idx] || `Plato LUXE ${idx + 1}`;
              return (
                <button
                  key={`${copyIdx}-${idx}`}
                  type="button"
                  tabIndex={copyIdx === 1 ? -1 : undefined}
                  aria-hidden={copyIdx === 1 ? true : undefined}
                  onClick={() => onSelectGalleryDish(idx)}
                  aria-label={copyIdx === 0 ? `Ver ${dishLabel} en la carta` : undefined}
                  className="w-[50vw] sm:w-[33.333vw] lg:w-[20vw] xl:w-[16.6667vw] shrink-0 aspect-square overflow-hidden relative group border-r border-[#6a6a6a]/40 cursor-pointer block"
                >
                  <SafeImage
                    src={img}
                    alt={copyIdx === 0 ? dishLabel : ''}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    fallbackLabel={dishLabel}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131417]/90 via-[#131417]/40 to-transparent px-3 py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-left">
                    <span className="text-[11px] uppercase tracking-widest text-white/95 font-medium block truncate">
                      {dishLabel}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>
    </>
  );
}
