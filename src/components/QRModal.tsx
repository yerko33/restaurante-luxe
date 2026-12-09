/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, QrCode, Smartphone, Check, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface QRModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QRModal({ isOpen, onClose }: QRModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="qr-modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div onClick={onClose} className="absolute inset-0" />
          <motion.div
            id="qr-modal-content"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-md bg-[#131417] border border-[#6a6a6a] p-8 text-center text-white shadow-2xl"
          >
            <button
              id="qr-modal-close-btn"
              type="button"
              onClick={onClose}
              aria-label="Cerrar menú QR"
              className="absolute top-4 right-4 p-2 border border-[#6a6a6a] hover:border-white text-[#dcdcdc] hover:text-white transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>

            <div className="flex justify-center mb-3">
              <QrCode className="size-7 text-white" />
            </div>

            <span className="text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b] block mb-1">
              Carta Interactiva
            </span>
            <h3 className="font-display text-2xl text-white mb-2">Menú Digital QR</h3>
            <p className="text-[14px] text-[#dcdcdc] max-w-xs mx-auto mb-6 leading-[1.55]">
              Escanea con tu teléfono celular para llevarte la carta gourmet completa e interactiva directamente en tu mesa.
            </p>

            <div className="inline-block p-5 border border-[#6a6a6a] mb-7">
              <div className="flex items-center justify-center size-44 bg-white p-2">
                <svg className="w-full h-full text-[#131417]" viewBox="0 0 100 100">
                  <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="11" y="11" width="13" height="13" fill="currentColor" />

                  <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="76" y="11" width="13" height="13" fill="currentColor" />

                  <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="11" y="76" width="13" height="13" fill="currentColor" />

                  <rect x="75" y="75" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="4" />
                  <rect x="80" y="80" width="5" height="5" fill="currentColor" />

                  <path fill="currentColor" d="M40,10 h10 v10 h-10 z M45,25 h15 v5 h-15 z M35,40 h10 v15 h-10 z M55,40 h15 v10 h-15 z" />
                  <path fill="currentColor" d="M10,40 h15 v5 h-15 z M15,50 h10 v10 h-10 z M40,65 h10 v15 h-10 z M55,60 h5 v5 h-5 z" />
                  <path fill="currentColor" d="M75,35 h10 v15 h-10 z M80,55 h15 v5 h-15 z M65,80 h15 v5 h-15 z M90,85 h5 v5 h-5 z" />
                </svg>
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#dcdcdc]">
                <Smartphone className="size-3.5" /> LUXE MENU
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                id="qr-modal-copy-link-btn"
                type="button"
                onClick={handleCopyLink}
                className="w-full h-11 border border-[#6a6a6a] hover:border-white text-white text-[12px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="size-4" />
                    <span>¡Enlace de Menú Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    <span>Copiar Enlace para Compartir</span>
                  </>
                )}
              </button>

              <button
                id="qr-modal-confirm-btn"
                type="button"
                onClick={onClose}
                className="w-full h-11 bg-white hover:bg-[#dcdcdc] text-[#131417] text-[12px] font-semibold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Entendido, Gracias
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
