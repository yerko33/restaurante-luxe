/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { EclipseLogoMark, EclipseStar } from './EclipseIcons';

interface FooterProps {
  setActiveSection: (sec: string) => void;
  setMenuCategory: (cat: 'todos' | 'entradas' | 'fondos' | 'bebidas' | 'postres') => void;
  openQRModal: () => void;
}

export default function Footer({ setActiveSection, setMenuCategory, openQRModal }: FooterProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleLinkClick = (
    sectionId: string,
    categoryId?: 'todos' | 'entradas' | 'fondos' | 'bebidas' | 'postres'
  ) => {
    setActiveSection(sectionId);
    if (categoryId) {
      setMenuCategory(categoryId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <footer id="Footer" className="bg-[#131417] border-t border-[#6a6a6a] text-white">
      <div className="max-w-[90rem] mx-auto">
        {/* Top Centered Emblem + Contact & Hours + Navigation Links */}
        <div className="px-[5%] py-16">
          <div className="flex flex-col items-center gap-12">
            <button
              type="button"
              onClick={() => handleLinkClick('inicio')}
              className="flex flex-col items-center gap-2 cursor-pointer group"
              aria-label="Volver al inicio"
            >
              <EclipseLogoMark className="size-10 text-white group-hover:scale-105 transition-transform" />
              <span className="font-display text-xl tracking-[0.24em] uppercase text-white">
                LUXE RESTAURANTE
              </span>
            </button>

            {/* Two-Column Contact & Hours Row (.footer-top-row) */}
            <div className="w-full max-w-[48rem] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-10">
              <div className="space-y-3 text-[15px] text-[#dcdcdc]">
                <div>
                  <a href="mailto:hola@luxerestaurante.com" className="hover:text-white transition-colors">
                    hola@luxerestaurante.com
                  </a>
                </div>
                <div className="tabular-nums">+52 (55) 1234 5678</div>
                <div>
                  Av. Las Lomas 123, Zona Rosa
                  <br />
                  Ciudad de México, CP 11000
                </div>
              </div>

              <div className="space-y-3 text-[15px] text-[#dcdcdc]">
                <div className="flex items-center gap-2.5">
                  <EclipseStar className="size-3.5 text-white shrink-0" />
                  <span className="tabular-nums">Lun - Jue: 13:00 - 23:30 Hrs</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <EclipseStar className="size-3.5 text-white shrink-0" />
                  <span className="tabular-nums">Vie - Sáb: 13:00 - 00:30 Hrs</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <EclipseStar className="size-3.5 text-white shrink-0" />
                  <span className="tabular-nums">Domingo: 13:00 - 18:00 Hrs</span>
                </div>
              </div>
            </div>

            {/* Links Row with Sweeping Underlines (.footer-top-row.links) */}
            <div className="w-full max-w-[48rem] flex flex-wrap justify-between items-center gap-6">
              {(
                [
                  { id: 'inicio', label: 'Inicio' },
                  { id: 'carta', label: 'La Carta', cat: 'todos' },
                  { id: 'reservas', label: 'Reservas' },
                  { id: 'ubicacion', label: 'Ubicación' },
                  { id: 'nosotros', label: 'Nosotros' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id, 'cat' in item ? item.cat : undefined)}
                  className="eclipse-link text-[15px] text-white py-1 cursor-pointer whitespace-nowrap"
                >
                  <span>{item.label}</span>
                  <span className="eclipse-link-underline" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={openQRModal}
                className="eclipse-link text-[15px] text-white py-1 cursor-pointer whitespace-nowrap"
              >
                <span>Menú QR</span>
                <span className="eclipse-link-underline" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Divider (.footer-divider) */}
        <div className="w-full h-[1px] bg-[#6a6a6a]" />

        {/* Bottom Copyright & Socials (.footer-bottom) */}
        <div className="px-[5%] py-10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[14px] text-[#dcdcdc]">
            © 2026 LUXE Restaurante. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="eclipse-link text-[14px] text-[#dcdcdc] hover:text-white py-0.5"
            >
              <span>Instagram</span>
              <span className="eclipse-link-underline" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyShare}
              className="eclipse-link text-[14px] text-[#dcdcdc] hover:text-white py-0.5 cursor-pointer"
            >
              <span>{copiedLink ? 'Enlace Copiado' : 'Compartir'}</span>
              <span className="eclipse-link-underline" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
