/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useRef } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS, HERO_IMAGE } from '../data/menu';
import { Search, Wine, AlertCircle, ShieldAlert, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EclipseStar } from './EclipseIcons';
import SafeImage from './SafeImage';

interface MenuSectionProps {
  categoryFilter: 'todos' | 'entradas' | 'fondos' | 'bebidas' | 'postres';
  setCategoryFilter: (cat: 'todos' | 'entradas' | 'fondos' | 'bebidas' | 'postres') => void;
  onReservarConPlato: (dishName: string) => void;
  homeMode?: boolean;
  onOpenFullMenu?: () => void;
}

const TAB_ITEMS: Array<{
  id: 'todos' | 'entradas' | 'fondos' | 'postres' | 'bebidas';
  label: string;
  num: string;
}> = [
  { id: 'todos', label: 'Carta Completa', num: '/01' },
  { id: 'entradas', label: 'Entradas', num: '/02' },
  { id: 'fondos', label: 'Platos Fuertes', num: '/03' },
  { id: 'postres', label: 'Postres', num: '/04' },
  { id: 'bebidas', label: 'Bebidas', num: '/05' },
];

const HOME_TAB_ITEMS: Array<{
  id: 'todos' | 'recomendado' | 'menu-del-dia';
  label: string;
  num: string;
}> = [
  { id: 'todos', label: 'Selección Destacada', num: '/01' },
  { id: 'recomendado', label: 'Recomendados', num: '/02' },
  { id: 'menu-del-dia', label: 'Menú del Día', num: '/03' },
];

export default function MenuSection({
  categoryFilter,
  setCategoryFilter,
  onReservarConPlato,
  homeMode = false,
  onOpenFullMenu,
}: MenuSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const scrollToSectionTop = () => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    if (rect.top < 0) {
      const navbarOffset = 88;
      const targetY = window.scrollY + rect.top - navbarOffset;
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    }
  };
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [homeTab, setHomeTab] = useState<'todos' | 'recomendado' | 'menu-del-dia'>('todos');

  const [filterGlutenFree, setFilterGlutenFree] = useState(false);
  const [filterVegan, setFilterVegan] = useState(false);
  const [filterFeatured, setFilterFeatured] = useState(false);
  const [filterDailyMenu, setFilterDailyMenu] = useState(false);

  const [sommelierActive, setSommelierActive] = useState(false);
  const [sommelierPref, setSommelierPref] = useState<'meat' | 'fish' | 'truffle' | 'sweet' | null>(null);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (homeMode) {
        if (!item.featured && !item.dailyMenu) return false;
        if (homeTab === 'recomendado' && !item.featured) return false;
        if (homeTab === 'menu-del-dia' && !item.dailyMenu) return false;
      } else {
        if (categoryFilter !== 'todos' && item.category !== categoryFilter) {
          return false;
        }
        if (filterFeatured && !item.featured) return false;
        if (filterDailyMenu && !item.dailyMenu) return false;
      }

      if (
        searchTerm &&
        !item.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !item.description.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }
      if (filterGlutenFree && !item.glutenFree) return false;
      if (filterVegan && !item.vegan) return false;
      return true;
    });
  }, [
    homeMode,
    homeTab,
    searchTerm,
    categoryFilter,
    filterGlutenFree,
    filterVegan,
    filterFeatured,
    filterDailyMenu,
  ]);

  const sommelierPairing = useMemo(() => {
    if (!sommelierPref) return null;
    switch (sommelierPref) {
      case 'meat':
        return {
          wine: 'Cabernet Sauvignon Gran Reserva 2018 (Valle de Maipo)',
          desc: 'Un tinto estructurado con taninos redondos y aromas a frutos negros y especias, que corta magníficamente la riqueza de cortes premium como el Wagyu A5.',
          match: 'Wagyu A5 Parrillado',
        };
      case 'fish':
        return {
          wine: 'Sauvignon Blanc Fumé 2021 (Valle de Casablanca)',
          desc: 'Con notas cítricas vibrantes, un toque ahumado por sutil crianza de barrica y acidez mineral que equilibra los ácidos del Salmón Glaseado.',
          match: 'Salmón Glaseado',
        };
      case 'truffle':
        return {
          wine: 'Nebbiolo de Barolo DOCG 2017 (Piamonte, Italia)',
          desc: 'Lleno de elegancia, trufa terrosa, maderas y rosas secas. Se funde perfectamente con la riqueza fúngica e hipnótica del Risotto de Trufa.',
          match: 'Risotto de Trufa Negra',
        };
      case 'sweet':
        return {
          wine: 'Tokaji Aszú 5 Puttonyos (Hungría)',
          desc: 'Elixir dulce con refrescante acidez cítrica y matices frutales de damasco y miel, perfecto para acompañar el Volcán de Pistacho o el Tiramisú.',
          match: 'Volcán de Pistacho Selvático',
        };
    }
  }, [sommelierPref]);

  return (
    <section ref={sectionRef} id="menu-display-section" className="bg-[#131417] px-[5%] py-20 sm:py-24">
      <div className="max-w-[90rem] mx-auto">
        {/* Sticky 2-Column Eclipse Tabbed Menu (.food-tabs) */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.48fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Left Sticky Tabs & Minimalist Filters */}
          <div className="lg:sticky lg:top-28 space-y-8">
            <div>
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9b9b9b] mb-4">
                <EclipseStar className="size-3 text-white" />
                <span>{homeMode ? 'Recomendados & Menú del Día' : 'Sugerencias & Recetario'}</span>
              </div>

              <div className="flex flex-col space-y-1">
                {homeMode
                  ? HOME_TAB_ITEMS.map((tab) => {
                      const isActive = homeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setHomeTab(tab.id);
                            scrollToSectionTop();
                          }}
                          className={`group flex items-end gap-2.5 py-2 text-left transition-colors cursor-pointer ${
                            isActive ? 'text-white' : 'text-[#9b9b9b] hover:text-white'
                          }`}
                        >
                          <span
                            className={`h-[1px] bg-[#dcdcdc] mb-3 transition-all duration-300 ${
                              isActive ? 'w-8' : 'w-0 group-hover:w-5'
                            }`}
                          />
                          <span className="font-display text-[24px] sm:text-[30px] leading-[1.3]">
                            {tab.label}
                          </span>
                          <span className="text-[14px] text-[#9b9b9b] mb-1 tabular-nums">
                            {tab.num}
                          </span>
                        </button>
                      );
                    })
                  : TAB_ITEMS.map((tab) => {
                      const isActive = categoryFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setCategoryFilter(tab.id);
                            scrollToSectionTop();
                          }}
                          className={`group flex items-end gap-2.5 py-2 text-left transition-colors cursor-pointer ${
                            isActive ? 'text-white' : 'text-[#9b9b9b] hover:text-white'
                          }`}
                        >
                          <span
                            className={`h-[1px] bg-[#dcdcdc] mb-3 transition-all duration-300 ${
                              isActive ? 'w-8' : 'w-0 group-hover:w-5'
                            }`}
                          />
                          <span className="font-display text-[24px] sm:text-[30px] leading-[1.3]">
                            {tab.label}
                          </span>
                          <span className="text-[14px] text-[#9b9b9b] mb-1 tabular-nums">
                            {tab.num}
                          </span>
                        </button>
                      );
                    })}
              </div>
            </div>

            {/* Minimalist Hairline Search */}
            <div className="pt-4 border-t border-[#6a6a6a]/50 space-y-5 max-w-xs">
              <div className="relative">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-[#9b9b9b]" />
                <input
                  type="text"
                  placeholder="Buscar Wagyu, Trufa, Magret..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent border-b border-[#6a6a6a] focus:border-white focus:outline-none pl-7 pr-2 py-2.5 text-[14px] text-white placeholder:text-[#9b9b9b] transition-colors"
                />
              </div>

              {/* Clean Filter Toggles */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setFilterGlutenFree(!filterGlutenFree)}
                  className={`px-3 py-1.5 border text-[12px] tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    filterGlutenFree
                      ? 'bg-white text-[#131417] border-white font-semibold'
                      : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                  }`}
                >
                  Sin Gluten
                </button>
                <button
                  type="button"
                  onClick={() => setFilterVegan(!filterVegan)}
                  className={`px-3 py-1.5 border text-[12px] tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    filterVegan
                      ? 'bg-white text-[#131417] border-white font-semibold'
                      : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                  }`}
                >
                  Vegano
                </button>
                {!homeMode && (
                  <>
                    <button
                      type="button"
                      onClick={() => setFilterFeatured(!filterFeatured)}
                      className={`px-3 py-1.5 border text-[12px] tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                        filterFeatured
                          ? 'bg-white text-[#131417] border-white font-semibold'
                          : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                      }`}
                    >
                      Recomendado
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilterDailyMenu(!filterDailyMenu)}
                      className={`px-3 py-1.5 border text-[12px] tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                        filterDailyMenu
                          ? 'bg-white text-[#131417] border-white font-semibold'
                          : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                      }`}
                    >
                      Menú del Día
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSommelierActive(!sommelierActive)}
                className={`w-full py-3 px-4 border flex items-center justify-center gap-2 text-[12px] uppercase tracking-widest transition-colors cursor-pointer ${
                  sommelierActive
                    ? 'bg-white text-[#131417] border-white font-semibold'
                    : 'border-[#6a6a6a] text-white hover:border-white'
                }`}
              >
                <Wine className="size-4" />
                <span>Asistente Sommelier</span>
              </button>

              {homeMode && onOpenFullMenu && (
                <button
                  type="button"
                  onClick={onOpenFullMenu}
                  className="w-full py-3 px-4 bg-white text-[#131417] hover:bg-[#dcdcdc] text-[12px] font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Ver Carta Completa</span>
                  <ArrowRight className="size-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Editorial Accordion / Dish List */}
          <div className="w-full max-w-[48rem]">
            {/* Sommelier Wizard Drawer */}
            <AnimatePresence>
              {sommelierActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden mb-10"
                >
                  <div className="border border-[#6a6a6a] p-6 bg-[#18191d]">
                    <div className="flex items-center gap-2 mb-2">
                      <EclipseStar className="size-3.5 text-white" />
                      <h4 className="font-display text-[20px] text-white">
                        Recomiéndame un Maridaje
                      </h4>
                    </div>
                    <p className="text-[14px] text-[#dcdcdc] mb-5">
                      Seleccione qué tipo de platillo o textura gastronómica prefiere degustar en su velada, y nuestro sumiller digital le indicará el vino de guarda correspondiente.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                      {(['meat', 'fish', 'truffle', 'sweet'] as const).map((pref) => {
                        const labels = {
                          meat: 'Carnes / Wagyu',
                          fish: 'Salmón / Mariscos',
                          truffle: 'Trufa / Risotto',
                          sweet: 'Postres / Dulces',
                        };
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => setSommelierPref(pref)}
                            className={`p-3 border text-[12px] uppercase tracking-wider transition-colors cursor-pointer ${
                              sommelierPref === pref
                                ? 'bg-white text-[#131417] border-white font-semibold'
                                : 'border-[#6a6a6a] text-[#dcdcdc] hover:border-white'
                            }`}
                          >
                            {labels[pref]}
                          </button>
                        );
                      })}
                    </div>

                    {sommelierPairing && (
                      <div className="border-t border-[#6a6a6a] pt-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-[#9b9b9b] block mb-1">
                            Copa Sugerida
                          </span>
                          <h5 className="font-display text-[18px] text-white">
                            {sommelierPairing.wine}
                          </h5>
                          <p className="text-[13px] text-[#dcdcdc] mt-1">{sommelierPairing.desc}</p>
                          <p className="text-[12px] text-[#9b9b9b] mt-2">
                            Acompaña con: <strong className="text-white">{sommelierPairing.match}</strong>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const item = MENU_ITEMS.find((i) => i.name === sommelierPairing.match);
                            if (item) setSelectedDish(item);
                          }}
                          className="px-5 py-2.5 border border-[#6a6a6a] hover:border-white text-white text-[12px] uppercase tracking-widest transition-colors shrink-0 cursor-pointer"
                        >
                          Ver Platillo
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dish List */}
            {filteredItems.length === 0 ? (
              <div className="border border-[#6a6a6a] p-12 text-center">
                <AlertCircle className="size-8 text-[#9b9b9b] mx-auto mb-3" />
                <p className="text-[#dcdcdc] text-[15px] mb-5">
                  No encontramos platillos con los filtros seleccionados.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setFilterGlutenFree(false);
                    setFilterVegan(false);
                    setFilterFeatured(false);
                    setFilterDailyMenu(false);
                    setHomeTab('todos');
                    setCategoryFilter('todos');
                  }}
                  className="px-6 py-2.5 border border-[#6a6a6a] hover:border-white text-white text-[12px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div id="menu-grid-items" className="divide-y divide-[#6a6a6a] border-y border-[#6a6a6a]">
                {filteredItems.map((dish) => (
                  <article
                    key={dish.id}
                    onClick={() => setSelectedDish(dish)}
                    className="group py-6 cursor-pointer flex gap-5 sm:gap-6 items-start transition-colors hover:bg-white/[0.02] px-2"
                  >
                    {/* Square Framed Thumbnail */}
                    <div className="w-20 sm:w-24 aspect-square border border-[#6a6a6a] p-1.5 shrink-0 bg-[#131417]">
                      <div className="w-full h-full overflow-hidden">
                        <SafeImage
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                          fallbackLabel={dish.name}
                        />
                      </div>
                    </div>

                    {/* Dish Details Row */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-[19px] sm:text-[22px] leading-[1.3] text-white group-hover:italic transition-all">
                          {dish.name}
                        </h3>
                        <div className="flex items-baseline gap-4 shrink-0">
                          <span className="text-[16px] font-semibold text-white tabular-nums">
                            ${dish.price.toFixed(2)}
                          </span>
                          <span className="hidden sm:inline text-[12px] uppercase tracking-widest text-[#9b9b9b] group-hover:text-white transition-colors">
                            Detalles
                          </span>
                        </div>
                      </div>

                      <p className="text-[14px] text-[#dcdcdc] leading-[1.55] mt-2">
                        {dish.description}
                      </p>

                      {/* Clean unboxed metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#9b9b9b] uppercase tracking-wider mt-3">
                        <span>{dish.category}</span>
                        {dish.featured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-white">Recomendado</span>
                          </>
                        )}
                        {dish.dailyMenu && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-white">Menú del Día</span>
                          </>
                        )}
                        {dish.glutenFree && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Sin Gluten</span>
                          </>
                        )}
                        {dish.vegan && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Vegano</span>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Eclipse Signature Arch CTA at Bottom of Menu */}
            <div className="pt-20 flex justify-center">
              <button
                type="button"
                onClick={() => onReservarConPlato('')}
                className="w-full max-w-[15rem] border border-[#6a6a6a] hover:border-white rounded-t-[20rem] p-4 relative overflow-hidden group cursor-pointer transition-colors"
              >
                <div className="rounded-t-[20rem] overflow-hidden relative aspect-[5/7] bg-[#1b1d22]">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt="Reservar Mesa en LUXE"
                    className="w-full h-full object-cover opacity-65 group-hover:scale-105 group-hover:opacity-80 transition-all duration-500"
                    fallbackLabel="Reservar Mesa"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131417]/80 via-[#131417]/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center pt-10 px-4 text-center">
                    <EclipseStar className="size-4 text-white mb-2" />
                    <span className="font-display text-[22px] text-white">Reservar Mesa</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dish Details Slide-Over Drawer (Eclipse Obsidian Style) */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/75 backdrop-blur-sm">
            <div onClick={() => setSelectedDish(null)} className="absolute inset-0" />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="relative w-full max-w-lg h-full bg-[#131417] text-white border-l border-[#6a6a6a] shadow-2xl overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#6a6a6a]">
                  <SafeImage
                    alt={selectedDish.name}
                    src={selectedDish.image}
                    className="w-full h-full object-cover"
                    fallbackLabel={selectedDish.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131417] via-[#131417]/30 to-transparent" />

                  <button
                    type="button"
                    onClick={() => setSelectedDish(null)}
                    aria-label="Cerrar detalles del plato"
                    className="absolute top-4 right-4 size-10 bg-[#131417]/90 border border-[#6a6a6a] hover:border-white text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="size-5" />
                  </button>

                  <div className="absolute bottom-5 left-6 right-6">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#dcdcdc] block mb-1">
                      {selectedDish.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">
                      {selectedDish.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-baseline justify-between pb-4 border-b border-[#6a6a6a]">
                    <span className="text-[12px] uppercase tracking-widest text-[#9b9b9b]">
                      Precio del Platillo
                    </span>
                    <span className="font-display text-3xl text-white tabular-nums">
                      ${selectedDish.price.toFixed(2)}
                    </span>
                  </div>

                  <div>
                    <h5 className="text-[12px] uppercase tracking-widest text-[#9b9b9b] mb-2">
                      Descripción Culinaria
                    </h5>
                    <p className="text-[15px] text-[#dcdcdc] leading-[1.65]">
                      {selectedDish.description} Elaborado minuciosamente por nuestro equipo de cocina para ofrecer equilibrio, textura y riqueza aromática.
                    </p>
                  </div>

                  {(selectedDish.glutenFree || selectedDish.vegan || selectedDish.featured || selectedDish.dailyMenu) && (
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#dcdcdc] uppercase tracking-wider py-2 border-y border-[#6a6a6a]/50">
                      {[
                        selectedDish.featured ? 'Recomendado' : null,
                        selectedDish.dailyMenu ? 'Menú del Día' : null,
                        selectedDish.glutenFree ? 'Sin Gluten (GF)' : null,
                        selectedDish.vegan ? 'Vegano (V)' : null,
                      ]
                        .filter(Boolean)
                        .map((tag, i) => (
                          <span key={tag} className="inline-flex items-center gap-2">
                            {i > 0 && <span aria-hidden="true">·</span>}
                            <span>{tag}</span>
                          </span>
                        ))}
                    </div>
                  )}

                  {selectedDish.pairing && (
                    <div className="p-5 border border-[#6a6a6a] flex gap-4 items-start">
                      <Wine className="size-5 text-white shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-[11px] uppercase tracking-widest text-[#9b9b9b] mb-1">
                          Maridaje Recomendado
                        </h4>
                        <p className="font-display text-[16px] text-white">{selectedDish.pairing}</p>
                        <p className="text-[13px] text-[#dcdcdc] mt-1.5">
                          Los matices aromáticos de esta copa complementan y expanden la suntuosidad de los ingredientes de este plato.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="p-4 border border-[#6a6a6a]/60 flex items-start gap-3">
                    <ShieldAlert className="size-4 text-[#9b9b9b] shrink-0 mt-0.5" />
                    <p className="text-[12px] text-[#9b9b9b] leading-[1.5]">
                      Si tienes alguna alergia severa o restricción, infórmanos al completar tu reserva. Nos complace adaptar cualquiera de nuestros platos para tu bienestar.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-[#6a6a6a] flex gap-3 bg-[#131417]">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="w-1/3 h-12 border border-[#6a6a6a] hover:border-white text-white text-[12px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onReservarConPlato(selectedDish.name);
                    setSelectedDish(null);
                  }}
                  className="w-2/3 h-12 bg-white hover:bg-[#dcdcdc] text-[#131417] text-[12px] font-semibold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Reservar Mesa Para Probar</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
