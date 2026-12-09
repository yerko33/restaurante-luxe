/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Clock, Compass, Navigation2, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { EclipseStar } from './EclipseIcons';

export default function LocationSection() {
  const [directionsStatus, setDirectionsStatus] = useState(false);

  const handleGetDirections = () => {
    setDirectionsStatus(true);
    setTimeout(() => setDirectionsStatus(false), 5000);
  };

  return (
    <section id="location-contact-section" className="py-20 sm:py-24 px-[5%] bg-[#131417]">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b] mb-3">
                <EclipseStar className="size-3 text-white" />
                <span>Visítanos</span>
              </div>
              <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.3] text-white font-normal mb-4">
                Ubicación &amp; Horarios
              </h2>
              <p className="text-[#dcdcdc] text-[15px] leading-[1.6]">
                Nos encontramos en el corazón de la exclusiva Zona Rosa. Un refugio de sosiego minimalista diseñado para suspender la rutina cotidiana.
              </p>
            </div>

            <div className="divide-y divide-[#6a6a6a] border-y border-[#6a6a6a]">
              <div className="flex gap-4 items-start py-5">
                <MapPin className="size-5 text-white shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] text-[#9b9b9b] uppercase tracking-widest">
                    Dirección
                  </h4>
                  <p className="font-display text-[17px] text-white mt-1">
                    Av. Las Lomas 123, Zona Rosa
                  </p>
                  <p className="text-[13px] text-[#dcdcdc] mt-0.5">Ciudad de México, CP 11000</p>
                </div>
              </div>

              <div className="flex gap-4 items-start py-5">
                <Clock className="size-5 text-white shrink-0 mt-0.5" />
                <div className="w-full">
                  <h4 className="text-[11px] text-[#9b9b9b] uppercase tracking-widest">
                    Horario de Operación
                  </h4>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] mt-2">
                    <div>
                      <span className="text-[#9b9b9b]">Lun - Jue:</span>
                      <p className="text-white tabular-nums">13:00 - 23:30 Hrs</p>
                    </div>
                    <div>
                      <span className="text-[#9b9b9b]">Vie - Sáb:</span>
                      <p className="text-white tabular-nums">13:00 - 00:30 Hrs</p>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[#9b9b9b]">Domingo:</span>
                      <p className="text-white tabular-nums">
                        13:00 - 18:00 Hrs{' '}
                        <span className="text-[12px] text-[#9b9b9b] italic">
                          (Menú de degustación continuo)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start py-5">
                <Phone className="size-5 text-white shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] text-[#9b9b9b] uppercase tracking-widest">
                    Reserva Telefónica &amp; Dudas
                  </h4>
                  <p className="font-display text-[17px] text-white mt-1 tabular-nums">
                    +52 (55) 1234 5678
                  </p>
                  <p className="text-[13px] text-[#dcdcdc] mt-0.5">hola@luxerestaurante.com</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGetDirections}
              className="w-full h-12 bg-white hover:bg-[#dcdcdc] text-[#131417] text-[12px] font-semibold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {directionsStatus ? (
                <>
                  <CheckCircle className="size-4" />
                  <span>¡Ruta Enviada a su Dispositivo GPS!</span>
                </>
              ) : (
                <>
                  <Navigation2 className="size-4" />
                  <span>Enviar Coordenadas a mi Celular</span>
                </>
              )}
            </button>
          </div>

          {/* Right Block: Minimalist Architectural Line Map */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] bg-[#18191d] border border-[#6a6a6a] p-6 overflow-hidden">
              <div className="absolute inset-0 opacity-90 select-none">
                <svg className="w-full h-full text-white/15" viewBox="0 0 400 250">
                  <line x1="10" y1="0" x2="10" y2="250" stroke="currentColor" strokeWidth="0.6" />
                  <line x1="80" y1="0" x2="80" y2="250" stroke="currentColor" strokeWidth="0.6" />
                  <line x1="180" y1="0" x2="180" y2="250" stroke="currentColor" strokeWidth="0.6" />
                  <line x1="280" y1="0" x2="280" y2="250" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3,3" />
                  <line x1="340" y1="0" x2="340" y2="250" stroke="currentColor" strokeWidth="0.6" />

                  <line x1="0" y1="40" x2="400" y2="40" stroke="currentColor" strokeWidth="0.6" />
                  <line x1="0" y1="120" x2="400" y2="120" stroke="currentColor" strokeWidth="0.6" />
                  <line x1="0" y1="190" x2="400" y2="190" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3,3" />

                  <path d="M 0,0 Q 150,80 300,40 T 400,20" fill="none" stroke="#ffffff" strokeWidth="1" className="opacity-25" />
                  <path d="M 0,220 Q 120,150 250,210 T 400,180" fill="none" stroke="#ffffff" strokeWidth="1" className="opacity-20" />

                  <text x="25" y="25" fill="rgba(255,255,255,0.45)" fontSize="6" fontFamily="monospace">
                    REFORMA LOMAS
                  </text>
                  <text x="315" y="210" fill="rgba(255,255,255,0.45)" fontSize="6" fontFamily="monospace">
                    ZONA ROSA CENTRO
                  </text>
                </svg>
              </div>

              <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                <div className="p-3 bg-white text-[#131417] rounded-full shadow-lg">
                  <Compass className="size-5" />
                </div>

                <div className="bg-[#131417] border border-[#6a6a6a] px-4 py-2 text-center mt-2.5">
                  <span className="font-display text-[13px] text-white block">
                    LUXE RESTAURANTE
                  </span>
                  <span className="text-[11px] text-[#9b9b9b] block">Av. Las Lomas 123</span>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 border border-[#6a6a6a] bg-[#131417]/90 py-1 px-3 text-[11px] text-[#dcdcdc] font-mono tabular-nums">
                19.4326° N, 99.1332° W
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
