/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, FormEvent } from 'react';
import { Reservation, TableState } from '../types';
import {
  Calendar,
  Clock,
  Users,
  Ticket,
  Trash2,
  Sofa,
  ShieldAlert,
  Coffee,
  AlertCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EclipseStar } from './EclipseIcons';

interface ReservationSectionProps {
  preSelectedDish?: string;
  clearPreSelectedDish?: () => void;
}

const TABLES_BY_AREA: Record<string, TableState[]> = {
  salon: [
    { id: 'S1', capacity: 2, status: 'available', x: 20, y: 30, label: 'Mesa 1' },
    { id: 'S2', capacity: 4, status: 'available', x: 20, y: 70, label: 'Mesa 2' },
    { id: 'S3', capacity: 6, status: 'booked', x: 50, y: 20, label: 'VIP Imperial' },
    { id: 'S4', capacity: 4, status: 'available', x: 50, y: 70, label: 'Mesa 4' },
    { id: 'S5', capacity: 2, status: 'available', x: 80, y: 30, label: 'Cupido' },
    { id: 'S6', capacity: 8, status: 'available', x: 80, y: 70, label: 'Mesa Real' },
  ],
  terraza: [
    { id: 'T1', capacity: 2, status: 'available', x: 25, y: 25, label: 'Balcón 1' },
    { id: 'T2', capacity: 2, status: 'booked', x: 25, y: 75, label: 'Balcón 2' },
    { id: 'T3', capacity: 4, status: 'available', x: 50, y: 50, label: 'Mirador Central' },
    { id: 'T4', capacity: 4, status: 'available', x: 75, y: 25, label: 'Sofá Terraza' },
    { id: 'T5', capacity: 6, status: 'booked', x: 75, y: 75, label: 'Jardín Cúpula' },
  ],
  cava: [
    { id: 'C1', capacity: 10, status: 'available', x: 50, y: 50, label: 'Gran Mesa del Sommelier' },
    { id: 'C2', capacity: 4, status: 'booked', x: 20, y: 80, label: 'Cava Nicho A' },
    { id: 'C3', capacity: 4, status: 'available', x: 80, y: 80, label: 'Cava Nicho B' },
  ],
  barra: [
    { id: 'B1', capacity: 1, status: 'available', x: 15, y: 40, label: 'Taburete 1' },
    { id: 'B2', capacity: 1, status: 'available', x: 30, y: 40, label: 'Taburete 2' },
    { id: 'B3', capacity: 1, status: 'booked', x: 45, y: 40, label: 'Taburete 3' },
    { id: 'B4', capacity: 1, status: 'available', x: 60, y: 40, label: 'Taburete 4' },
    { id: 'B5', capacity: 1, status: 'available', x: 75, y: 40, label: 'Taburete 5' },
    { id: 'B6', capacity: 1, status: 'booked', x: 88, y: 40, label: 'Taburete 6' },
  ],
};

const AVAILABLE_TIMES = [
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30',
];

export default function ReservationSection({
  preSelectedDish,
  clearPreSelectedDish,
}: ReservationSectionProps) {
  const [activeReservation, setActiveReservation] = useState<Reservation | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formError, setFormError] = useState<string | null>(null);
  const [capacityNotice, setCapacityNotice] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const [area, setArea] = useState<'salon' | 'terraza' | 'cava' | 'barra'>('salon');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [requests, setRequests] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('luxe_active_reservation');
    if (saved) {
      try {
        setActiveReservation(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading saved reservation', e);
      }
    }
  }, []);

  useEffect(() => {
    if (preSelectedDish) {
      setRequests(`Deseamos probar especialmente el plato destacado: "${preSelectedDish}".`);
      setStep(1);
    }
  }, [preSelectedDish]);

  const tables = useMemo(() => TABLES_BY_AREA[area], [area]);

  const selectedTable = useMemo(() => {
    if (!selectedTableId) return null;
    return tables.find((t) => t.id === selectedTableId) || null;
  }, [selectedTableId, tables]);

  const validateStep1 = () => {
    if (!date) {
      setFormError('Por favor, selecciona una fecha para tu reserva.');
      return;
    }
    if (!time) {
      setFormError('Por favor, selecciona un horario disponible.');
      return;
    }
    setFormError(null);
    setStep(2);
  };

  const handleSelectTable = (table: TableState) => {
    if (table.status === 'booked') return;

    if (guests > table.capacity) {
      setCapacityNotice(
        `Nota: ${table.label} tiene capacidad sugerida de ${table.capacity} personas (seleccionaste ${guests} invitados).`
      );
    } else {
      setCapacityNotice(null);
    }

    setSelectedTableId(table.id === selectedTableId ? null : table.id);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setFormError('Por favor, completa todos los campos de contacto requeridos.');
      return;
    }
    setFormError(null);

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const code = `LX-${date.replace(/-/g, '')}-${randomSuffix}`;

    const newReservation: Reservation = {
      id: Math.random().toString(36).substring(2),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      section: area,
      tableId: selectedTableId || undefined,
      specialRequests: requests.trim() || undefined,
      confirmationCode: code,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('luxe_active_reservation', JSON.stringify(newReservation));
    setActiveReservation(newReservation);

    if (clearPreSelectedDish) {
      clearPreSelectedDish();
    }
  };

  const handleCancelReservation = () => {
    localStorage.removeItem('luxe_active_reservation');
    setActiveReservation(null);
    setConfirmCancel(false);
    setStep(1);
    setSelectedTableId(null);
    setDate('');
    setTime('');
    setGuests(2);
    setName('');
    setEmail('');
    setPhone('');
    setRequests('');
  };

  const getAreaLabel = (areaCode: string) => {
    switch (areaCode) {
      case 'salon':
        return 'Salón Dorado';
      case 'terraza':
        return 'Terraza Panorámica';
      case 'cava':
        return 'Cava Privada';
      case 'barra':
        return 'Barra de Autor';
      default:
        return areaCode;
    }
  };

  const getFormattedDateString = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      const parts = dateStr.split('-');
      const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <section id="reservation-room-section" className="py-20 sm:py-24 px-[5%] bg-[#131417]">
      <div className="max-w-[68rem] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b] mb-3">
            <EclipseStar className="size-3 text-white" />
            <span>Reservar Online</span>
          </div>
          <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.3] text-white font-normal">
            Gestión de Mesas y Experiencias
          </h2>
          <p className="text-[#dcdcdc] text-[15px] mt-3">
            Planifica tu experiencia sensorial en nuestros sofisticados rincones arquitectónicos. Reservas verificadas al instante.
          </p>
        </div>

        {activeReservation ? (
          <motion.div
            id="active-ticket-display"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl mx-auto border border-[#6a6a6a] bg-[#131417]"
          >
            <div className="p-8 border-b border-[#6a6a6a] text-center">
              <Ticket className="size-7 text-white mx-auto mb-3" />
              <h3 className="font-display text-2xl text-white">LUXE RESTAURANTE</h3>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b] mt-1">
                Reserva Confirmada · Ticket de Acceso Exclusivo
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="text-center pb-5 border-b border-[#6a6a6a]">
                <span className="text-[11px] uppercase tracking-widest text-[#9b9b9b] block mb-1">
                  Código de Confirmación
                </span>
                <p className="font-display text-2xl text-white tracking-widest select-all tabular-nums">
                  {activeReservation.confirmationCode}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 text-[13px] border-b border-[#6a6a6a] pb-6">
                <div>
                  <span className="text-[#9b9b9b] uppercase tracking-widest block mb-1 text-[11px]">
                    Comensal
                  </span>
                  <p className="font-display text-[17px] text-white">{activeReservation.name}</p>
                </div>
                <div>
                  <span className="text-[#9b9b9b] uppercase tracking-widest block mb-1 text-[11px]">
                    Invitados
                  </span>
                  <p className="text-white flex items-center gap-1.5 tabular-nums">
                    <Users className="size-4 text-[#dcdcdc]" /> {activeReservation.guests} Personas
                  </p>
                </div>
                <div>
                  <span className="text-[#9b9b9b] uppercase tracking-widest block mb-1 text-[11px]">
                    Fecha
                  </span>
                  <p className="text-white">{getFormattedDateString(activeReservation.date)}</p>
                </div>
                <div>
                  <span className="text-[#9b9b9b] uppercase tracking-widest block mb-1 text-[11px]">
                    Horario
                  </span>
                  <p className="text-white flex items-center gap-1.5 tabular-nums">
                    <Clock className="size-4 text-[#dcdcdc]" /> {activeReservation.time} Hrs
                  </p>
                </div>
                <div>
                  <span className="text-[#9b9b9b] uppercase tracking-widest block mb-1 text-[11px]">
                    Ubicación / Área
                  </span>
                  <p className="text-white">{getAreaLabel(activeReservation.section)}</p>
                </div>
                <div>
                  <span className="text-[#9b9b9b] uppercase tracking-widest block mb-1 text-[11px]">
                    Número de Mesa
                  </span>
                  <p className="text-white tabular-nums">
                    {activeReservation.tableId
                      ? `Mesa #${activeReservation.tableId}`
                      : 'Asignación Automática'}
                  </p>
                </div>
              </div>

              {activeReservation.specialRequests && (
                <div className="p-4 border border-[#6a6a6a]">
                  <span className="text-[11px] text-[#9b9b9b] uppercase tracking-wider block mb-1">
                    Anotaciones Especiales:
                  </span>
                  <p className="text-[13px] text-[#dcdcdc] italic">
                    "{activeReservation.specialRequests}"
                  </p>
                </div>
              )}

              <div className="flex items-start gap-2.5 text-[12px] text-[#9b9b9b] leading-[1.6]">
                <ShieldAlert className="size-4 text-[#dcdcdc] shrink-0 mt-0.5" />
                <p>
                  Sugerimos llegar 10 minutos antes de la hora estipulada. La mesa reservada se guardará por un lapso máximo de 15 minutos de cortesía. Presente este ticket digital al recepcionista.
                </p>
              </div>

              {confirmCancel ? (
                <div className="p-4 border border-[#9b9b9b] space-y-3">
                  <p className="text-[13px] text-white">
                    ¿Confirmas cancelar tu reserva en LUXE? Esta acción no se puede deshacer.
                  </p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setConfirmCancel(false)}
                      className="flex-1 h-10 border border-[#6a6a6a] hover:border-white text-xs uppercase tracking-widest text-white cursor-pointer"
                    >
                      Conservar Reserva
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelReservation}
                      className="flex-1 h-10 bg-white text-[#131417] hover:bg-[#dcdcdc] text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Sí, Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#6a6a6a]">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="h-11 border border-[#6a6a6a] hover:border-white text-white text-[12px] uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    Imprimir Ticket
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(true)}
                    className="h-11 border border-[#6a6a6a] hover:border-white text-[#dcdcdc] hover:text-white text-[12px] uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                    <span>Cancelar Reserva</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <div className="border border-[#6a6a6a] flex flex-col md:flex-row">
            {/* Step Progress Sidebar */}
            <div className="md:w-1/3 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#6a6a6a] flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b] block mb-2">
                  Fácil en 3 pasos
                </span>
                <h3 className="font-display text-2xl text-white mb-7">
                  Detalles de la Reserva
                </h3>

                <div className="space-y-6">
                  {[
                    { n: 1, title: 'Fecha y Zona', desc: 'Señale su ambiente favorito' },
                    { n: 2, title: 'Selección de Mesa', desc: 'Elegir su mesa en el mapa' },
                    { n: 3, title: 'Contacto y Envío', desc: 'Confirmación digital instantánea' },
                  ].map((item) => (
                    <div key={item.n} className="flex gap-3.5 items-center">
                      <div
                        className={`size-8 rounded-full border flex items-center justify-center text-xs shrink-0 tabular-nums ${
                          step >= item.n
                            ? 'bg-white text-[#131417] border-white font-semibold'
                            : 'border-[#6a6a6a] text-[#9b9b9b]'
                        }`}
                      >
                        {item.n}
                      </div>
                      <div>
                        <p className="font-display text-[15px] text-white">{item.title}</p>
                        <p className="text-[12px] text-[#9b9b9b]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#6a6a6a] mt-8 text-[13px] text-[#9b9b9b] space-y-2">
                <p className="flex justify-between">
                  <span>Área:</span>
                  <strong className="text-white">{getAreaLabel(area)}</strong>
                </p>
                {date && (
                  <p className="flex justify-between">
                    <span>Fecha:</span>
                    <strong className="text-white tabular-nums">{date}</strong>
                  </p>
                )}
                {time && (
                  <p className="flex justify-between">
                    <span>Horario:</span>
                    <strong className="text-white tabular-nums">{time} Hrs</strong>
                  </p>
                )}
                {selectedTableId && (
                  <p className="flex justify-between">
                    <span>Mesa:</span>
                    <strong className="text-white tabular-nums">#{selectedTableId}</strong>
                  </p>
                )}
              </div>
            </div>

            {/* Active Step Form */}
            <div className="md:w-2/3 p-6 sm:p-8">
              {formError && (
                <div className="mb-5 p-3.5 border border-white text-[13px] text-white flex items-center gap-2">
                  <AlertCircle className="size-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-display text-[22px] text-white mb-1">
                      Paso 1: Fecha, Hora y Zona
                    </h4>
                    <p className="text-[14px] text-[#dcdcdc]">
                      Dinos cuándo planeas visitarnos y qué rincón especial te gustaría habitar.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest block">
                      Escoge tu ambiente favorito
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'salon', label: 'Salón Principal', desc: 'Atmósfera íntima y luz tenue' },
                        { id: 'terraza', label: 'Terraza Panorámica', desc: 'Bajo las estrellas y vista' },
                        { id: 'cava', label: 'Cava Subterránea', desc: 'Privado y rodeado de cosechas' },
                        { id: 'barra', label: 'Barra de Autor', desc: 'Cócteles de origen en vivo' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setArea(item.id as 'salon' | 'terraza' | 'cava' | 'barra');
                            setSelectedTableId(null);
                          }}
                          className={`p-4 text-left border transition-colors flex flex-col cursor-pointer ${
                            area === item.id
                              ? 'border-white bg-white/[0.06] text-white'
                              : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                          }`}
                        >
                          <span className="font-display text-[16px] text-white">{item.label}</span>
                          <span className="text-[12px] text-[#9b9b9b] mt-1">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest flex items-center gap-1.5">
                        <Calendar className="size-3.5 text-white" /> Fecha del Evento
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setSelectedTableId(null);
                          setFormError(null);
                        }}
                        className="w-full h-11 bg-transparent border-b border-[#6a6a6a] focus:border-white focus:outline-none px-1 text-[14px] text-white transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest flex items-center gap-1.5">
                        <Users className="size-3.5 text-white" /> Número de Invitados
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[1, 2, 4, 6, 8, 10].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => {
                              setGuests(num);
                              setSelectedTableId(null);
                            }}
                            className={`size-10 border text-[13px] transition-colors tabular-nums cursor-pointer ${
                              guests === num
                                ? 'bg-white text-[#131417] border-white font-semibold'
                                : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest flex items-center gap-1.5">
                      <Clock className="size-3.5 text-white" /> Horario Disponible
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {AVAILABLE_TIMES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setTime(t);
                            setFormError(null);
                          }}
                          className={`px-3.5 py-2 border text-[13px] transition-colors tabular-nums cursor-pointer ${
                            time === t
                              ? 'bg-white text-[#131417] border-white font-semibold'
                              : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={validateStep1}
                      className="px-7 py-3 bg-white hover:bg-[#dcdcdc] text-[#131417] text-[12px] font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Continuar al Paso 2
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-display text-[22px] text-white mb-1">
                      Paso 2: Reserva Visual de Mesa
                    </h4>
                    <p className="text-[14px] text-[#dcdcdc]">
                      Haga clic en una mesa disponible en el mapa de{' '}
                      <strong className="text-white">{getAreaLabel(area)}</strong>.
                    </p>
                  </div>

                  <div className="relative aspect-[16/10] bg-[#18191d] border border-[#6a6a6a] p-6 overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-1/2 left-3 -translate-y-1/2 text-[9px] text-[#9b9b9b] uppercase tracking-widest rotate-90 select-none">
                      ENTRADA DE SERVICIO
                    </div>

                    <div className="absolute top-3 right-4 text-[10px] text-[#9b9b9b] uppercase tracking-widest select-none">
                      RECEPCIÓN
                    </div>

                    <div className="relative w-full h-[180px] sm:h-[220px]">
                      {tables.map((table) => {
                        const isSelected = selectedTableId === table.id;
                        const isBooked = table.status === 'booked';

                        return (
                          <button
                            key={table.id}
                            type="button"
                            onClick={() => handleSelectTable(table)}
                            style={{ left: `${table.x}%`, top: `${table.y}%` }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all p-2.5 flex flex-col items-center justify-center shrink-0 border cursor-pointer ${
                              isBooked
                                ? 'bg-[#131417] border-[#6a6a6a]/40 text-[#6a6a6a] cursor-not-allowed'
                                : isSelected
                                  ? 'bg-white border-white text-[#131417] scale-105'
                                  : 'bg-[#131417] hover:border-white border-[#6a6a6a] text-white'
                            }`}
                          >
                            {table.capacity > 6 ? (
                              <Sofa className="size-4 mb-0.5" />
                            ) : (
                              <Coffee className="size-3.5 mb-0.5" />
                            )}
                            <span className="text-[10px] font-semibold leading-none whitespace-nowrap">
                              {table.label}
                            </span>
                            <span className="text-[9px] opacity-75 mt-1 tabular-nums">
                              {table.capacity}p máx
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-5 justify-center text-[11px] text-[#9b9b9b] border-t border-[#6a6a6a]/60 pt-3">
                      <div className="flex items-center gap-1.5">
                        <span className="size-3 border border-[#6a6a6a] bg-[#131417]" />
                        <span>Disponible</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="size-3 border border-[#6a6a6a]/40 bg-[#131417]" />
                        <span>Ocupado</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="size-3 bg-white" />
                        <span>Tu Selección</span>
                      </div>
                    </div>
                  </div>

                  {capacityNotice && (
                    <p className="text-[12px] text-[#dcdcdc]">{capacityNotice}</p>
                  )}

                  {selectedTable && (
                    <div className="p-4 border border-[#6a6a6a] flex items-center justify-between">
                      <div>
                        <h5 className="font-display text-[16px] text-white">
                          {selectedTable.label} Seleccionada
                        </h5>
                        <p className="text-[12px] text-[#9b9b9b] mt-0.5">
                          Capacidad máxima de {selectedTable.capacity} comensales en {getAreaLabel(area)}.
                        </p>
                      </div>
                      <span className="text-[#131417] text-[12px] font-semibold bg-white px-3 py-1 tabular-nums">
                        Mesa {selectedTable.id}
                      </span>
                    </div>
                  )}

                  <div className="pt-2 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-6 py-3 border border-[#6a6a6a] hover:border-white text-white text-[12px] uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Atrás
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-7 py-3 bg-white hover:bg-[#dcdcdc] text-[#131417] text-[12px] font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Siguiente: Contacto
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div>
                    <h4 className="font-display text-[22px] text-white mb-1">
                      Paso 3: Detalles del Comensal
                    </h4>
                    <p className="text-[14px] text-[#dcdcdc]">
                      Completa con tus datos de contacto para emitir y registrar el boleto digital de acceso.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest block">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Juan de la Vega"
                        className="w-full h-11 bg-transparent border-b border-[#6a6a6a] focus:border-white focus:outline-none px-1 text-[14px] text-white transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest block">
                          Correo Electrónico *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="tu@email.com"
                          className="w-full h-11 bg-transparent border-b border-[#6a6a6a] focus:border-white focus:outline-none px-1 text-[14px] text-white transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest block">
                          Teléfono Celular *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+52 (55) 1234 5678"
                          className="w-full h-11 bg-transparent border-b border-[#6a6a6a] focus:border-white focus:outline-none px-1 text-[14px] text-white transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] text-[#9b9b9b] uppercase tracking-widest block">
                        Notas del Evento, Alergias o Petición Especial
                      </label>
                      <textarea
                        value={requests}
                        onChange={(e) => setRequests(e.target.value)}
                        placeholder="Mencione alergias severas o si está celebrando un evento especial."
                        rows={3}
                        className="w-full bg-transparent border border-[#6a6a6a] focus:border-white focus:outline-none p-3 text-[14px] text-white transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <div className="p-4 border border-[#6a6a6a] flex items-start gap-3">
                    <EclipseStar className="size-4 text-white shrink-0 mt-1" />
                    <div>
                      <h6 className="font-display text-[14px] text-white">
                        Políticas de etiqueta y vestimenta
                      </h6>
                      <p className="text-[12px] text-[#9b9b9b] mt-0.5">
                        Para preservar la atmósfera distinguida, agradecemos portar vestimenta Casual Elegante (Smart Casual).
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-3 border border-[#6a6a6a] hover:border-white text-white text-[12px] uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Atrás
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-3 bg-white hover:bg-[#dcdcdc] text-[#131417] text-[12px] font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Confirmar y Emitir Ticket
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
