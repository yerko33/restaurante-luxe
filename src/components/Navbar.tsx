/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { EclipseLogoMark } from './EclipseIcons';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  setMenuCategory: (cat: 'todos' | 'entradas' | 'fondos' | 'bebidas' | 'postres') => void;
  openQRModal: () => void;
}

export default function Navbar({
  activeSection,
  setActiveSection,
  setMenuCategory,
  openQRModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    if (sectionId === 'carta') {
      setMenuCategory('todos');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderLink = (id: string, label: string) => (
    <button
      type="button"
      onClick={() => handleNavClick(id)}
      className={`eclipse-link text-[15px] leading-6 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
        activeSection === id ? 'is-active text-white' : 'text-[#dcdcdc] hover:text-white'
      }`}
    >
      <span>{label}</span>
      <span className="eclipse-link-underline" aria-hidden="true" />
    </button>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#131417]/95 backdrop-blur-sm border-b border-[#6a6a6a]/30">
      <div className="px-[5%]">
        <div className="max-w-[90rem] mx-auto py-4 flex items-center justify-between lg:justify-center">
          {/* Mobile Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            className="lg:hidden flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <EclipseLogoMark className="size-7 text-white" />
            <span className="font-display text-lg tracking-[0.2em] uppercase">LUXE</span>
          </button>

          {/* Desktop Centered Split Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-14 xl:gap-20 w-full">
            <div className="w-[38%] flex items-center justify-between gap-6">
              {renderLink('inicio', 'Inicio')}
              {renderLink('carta', 'La Carta')}
              {renderLink('nosotros', 'Nosotros')}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('inicio')}
              className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 cursor-pointer group"
              aria-label="LUXE Restaurante Inicio"
            >
              <EclipseLogoMark className="size-8 text-white transition-transform duration-300 group-hover:scale-105" />
              <span className="font-display text-lg tracking-[0.22em] uppercase">LUXE</span>
            </button>

            <div className="w-[38%] flex items-center justify-between gap-6">
              {renderLink('ubicacion', 'Ubicación')}
              {renderLink('reservas', 'Reservas')}
              <button
                type="button"
                onClick={openQRModal}
                className="eclipse-link text-[15px] leading-6 py-1 whitespace-nowrap shrink-0 cursor-pointer text-[#dcdcdc] hover:text-white transition-colors"
              >
                <span>Menú QR</span>
                <span className="eclipse-link-underline" aria-hidden="true" />
              </button>
            </div>
          </nav>

          {/* Mobile 3-Line Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden w-9 h-8 flex flex-col justify-center gap-1.5 cursor-pointer"
          >
            <span
              className={`block w-full h-[1px] bg-white transition-transform duration-200 ${
                mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-full h-[1px] bg-white transition-opacity duration-200 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-full h-[1px] bg-white transition-transform duration-200 ${
                mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#131417] border-b border-[#6a6a6a] px-[5%] py-6 animate-slide-down">
          <div className="flex flex-col items-center gap-4">
            {[
              { id: 'inicio', label: 'Inicio' },
              { id: 'carta', label: 'La Carta' },
              { id: 'nosotros', label: 'Nosotros' },
              { id: 'ubicacion', label: 'Ubicación' },
              { id: 'reservas', label: 'Reservas' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`font-display text-lg py-1.5 transition-colors cursor-pointer ${
                  activeSection === item.id ? 'text-white underline underline-offset-4' : 'text-[#9b9b9b]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openQRModal();
              }}
              className="mt-2 px-6 py-2.5 border border-[#6a6a6a] text-xs uppercase tracking-widest text-white hover:border-white transition-colors cursor-pointer"
            >
              Escáner Menú QR
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
