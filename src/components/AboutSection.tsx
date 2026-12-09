/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Target, Flame, Heart, Star } from 'lucide-react';
import SafeImage from './SafeImage';
import { HERO_IMAGE } from '../data/menu';
import { EclipseStar } from './EclipseIcons';

export default function AboutSection() {
  return (
    <section id="nosotros-philosophy-section" className="py-20 sm:py-24 px-[5%] bg-[#131417]">
      <div className="max-w-[90rem] mx-auto space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b]">
              <EclipseStar className="size-3 text-white" />
              <span>Quienes Somos</span>
            </div>
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.3] text-white font-normal">
              Una Leyenda Gastronómica Forjada en Silencio
            </h2>

            <p className="text-[#dcdcdc] text-[15px] leading-[1.7]">
              Fundado en 2001, LUXE nació bajo una única y tajante consigna: desafiar las barreras tradicionales del sabor. Lo que solía ser una pequeña casona familiar de adobe enclavada en las colinas se transformó, a lo largo de décadas de constancia y creatividad indomable, en un santuario minimalista de alta cocina.
            </p>
            <p className="text-[#dcdcdc] text-[15px] leading-[1.7]">
              Nuestras técnicas abrazan desde la fermentación artesanal de legados prehispánicos hasta las sutilezas de la cocina molecular contemporánea. Cada plato es concebido no solo como sustento, sino como un lienzo poético tridimensional que rinde tributo a las bondades de la tierra.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 text-center">
              <div className="p-5 border border-[#6a6a6a]">
                <span className="font-display text-3xl text-white block tabular-nums">3</span>
                <span className="text-[11px] text-[#9b9b9b] uppercase tracking-wider block mt-1">
                  Estrellas Michelin
                </span>
              </div>
              <div className="p-5 border border-[#6a6a6a]">
                <span className="font-display text-3xl text-white block tabular-nums">24k</span>
                <span className="text-[11px] text-[#9b9b9b] uppercase tracking-wider block mt-1">
                  Platos con Oro
                </span>
              </div>
              <div className="p-5 border border-[#6a6a6a]">
                <span className="font-display text-3xl text-white block tabular-nums">100%</span>
                <span className="text-[11px] text-[#9b9b9b] uppercase tracking-wider block mt-1">
                  Sustentable
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[360px] rounded-t-[20rem] border border-[#6a6a6a] p-3 overflow-hidden">
              <div className="relative w-full h-full rounded-t-[20rem] overflow-hidden">
                <SafeImage
                  alt="Salón y cocina de autor LUXE Restaurante"
                  src={HERO_IMAGE}
                  className="w-full h-full object-cover select-none"
                  fallbackLabel="Chef Ejecutivo Alexander Sterling"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131417]/90 via-[#131417]/30 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 z-10 text-center">
                  <div className="flex justify-center gap-1 text-white mb-2">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-3.5 fill-white" />
                    ))}
                  </div>
                  <p className="text-[14px] text-[#dcdcdc] italic leading-[1.6]">
                    "El respeto pulcro por los ciclos y estaciones de la semilla es lo que permite al comensal conectarse con la verdadera e inalterada naturaleza del sabor."
                  </p>
                  <span className="text-[11px] text-white uppercase tracking-widest block mt-2">
                    — Chef Ejecutivo Alexander Sterling
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#6a6a6a] pt-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b] mb-3">
              <EclipseStar className="size-3 text-white" />
              <span>Nuestra Filosofía</span>
            </div>
            <h3 className="font-display text-[32px] sm:text-[38px] text-white font-normal">
              Los Tres Pilares Culinarios
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Flame,
                title: 'El Fuego y Tiempo',
                text: 'Creemos en cocciones lentas sobre humores de maderas regionales seleccionadas. Los tuestes sutiles y el manejo preciso del calor resguardan las fibras originales de la carne Wagyu y vegetales heirloom.',
              },
              {
                icon: Target,
                title: 'Precisión en el Trazo',
                text: 'El emplatado es arte efímero. Cada reducción cítrica, perla de tapioca o brote germinado es colocado con pinza quirúrgica para estructurar no solo sabor, sino también balance cromático e impacto geométrico.',
              },
              {
                icon: Heart,
                title: 'Sostenibilidad Genuina',
                text: 'Nuestros proveedores son agricultores y pescadores de cooperativas locales. Respetamos rigurosamente las vedas biológicas y los descansos estacionales de las hortalizas para garantizar frescura impecable y comercio justo.',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="p-8 border border-[#6a6a6a]">
                  <Icon className="size-5 text-white mb-4" />
                  <h4 className="font-display text-[20px] text-white mb-3">{pillar.title}</h4>
                  <p className="text-[14px] text-[#dcdcdc] leading-[1.65]">{pillar.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
