/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Testimonial } from '../types';
import heroLuxeDiningImg from '../assets/images/hero_luxe_dining_1796504925021.jpg';
import dishWagyuA5Img from '../assets/images/dish_wagyu_a5.jpg';
import dishTartareImg from '../assets/images/dish_tartare_seafood_1796504924494.jpg';
import dishBurrataImg from '../assets/images/dish_burrata_artisan_1796504926463.jpg';
import dishRisottoTrufaImg from '../assets/images/dish_risotto_trufa.jpg';
import dishSalmonGlaseadoImg from '../assets/images/dish_salmon_glaseado.jpg';
import dishDuckMagretImg from '../assets/images/dish_duck_magret_1796504925184.jpg';
import dishPulpoBrasaImg from '../assets/images/dish_pulpo_brasa.jpg';
import dishRavioliLangostaImg from '../assets/images/dish_ravioli_langosta.jpg';
import dishArtisanDessertImg from '../assets/images/dish_artisan_dessert_1796504925395.jpg';
import dishMilhojasImg from '../assets/images/dish_milhojas.jpg';
import dishCraftCocktailImg from '../assets/images/dish_craft_cocktail_1796504925812.jpg';
import dishMacallan18Img from '../assets/images/dish_macallan_18.jpg';
import dishLavandaMocktailImg from '../assets/images/dish_lavanda_mocktail.jpg';
import testimonialElenaImg from '../assets/images/testimonial_elena.jpg';

export const HERO_IMAGE = heroLuxeDiningImg;

export const MENU_ITEMS: MenuItem[] = [
  // --- ENTRADAS ---
  {
    id: 'wagyu-a5',
    name: 'Wagyu A5 Parrillado',
    price: 85.00,
    description: 'Corte premium marmoleado con sales del Himalaya, acompañado de puré de chirivía ahumado y brotes orgánicos.',
    category: 'entradas',
    image: dishWagyuA5Img,
    featured: true,
    glutenFree: true,
    pairing: 'Cabernet Sauvignon Gran Reserva 2018'
  },
  {
    id: 'tartar-atun',
    name: 'Tártaro de Atún Aleta Azul',
    price: 28.00,
    description: 'Atún fresco cortado a cuchillo con aguacate cremoso, salsa ponzu trufada, sésamo negro y crujientes láminas de arroz.',
    category: 'entradas',
    image: dishTartareImg,
    dailyMenu: true,
    glutenFree: true,
    pairing: 'Chardonnay fermentado en barrica'
  },
  {
    id: 'pulpo-brasa',
    name: 'Pulpo Gallego Crujiente',
    price: 34.00,
    description: 'Tentáculos de pulpo español asados al carbón, sobre emulsión de pimentón de la Vera, patatas confitadas y alioli de azafrán.',
    category: 'entradas',
    image: dishPulpoBrasaImg,
    glutenFree: true,
    pairing: 'Vino Blanco Albariño Gallego'
  },
  {
    id: 'caprese-luxe',
    name: 'Burrata de Búfala & Oro',
    price: 26.00,
    description: 'Queso burrata artesanal con lámina de oro de 24k, pesto de pistacho siciliano, tomates heirloom confitados y reducción balsámica de Módena de 25 años.',
    category: 'entradas',
    image: dishBurrataImg,
    glutenFree: true,
    vegan: true,
    pairing: 'Champagne Brut Millésimé'
  },

  // --- FONDOS ---
  {
    id: 'risotto-trufa',
    name: 'Risotto de Trufa Negra',
    price: 42.00,
    description: 'Arroz carnaroli cremoso con esencia de bosque, parmesano de 36 meses y trufa negra fresca rallada al momento en mesa.',
    category: 'fondos',
    image: dishRisottoTrufaImg,
    featured: true,
    glutenFree: true,
    vegan: true,
    pairing: 'Nebbiolo de Barolo o Pinot Noir Envejecido'
  },
  {
    id: 'salmon-glaseado',
    name: 'Salmón Glaseado',
    price: 58.00,
    description: 'Filete fresco con reducción cítrica de kumquat, microgreens, espárragos tiernos a la mantequilla y perlas de tapioca al jengibre.',
    category: 'fondos',
    image: dishSalmonGlaseadoImg,
    featured: true,
    glutenFree: true,
    pairing: 'Sauvignon Blanc Fumé'
  },
  {
    id: 'magret-pato',
    name: 'Magret de Canard',
    price: 52.00,
    description: 'Pechuga de pato premium con tueste crujiente, compota de frutos rojos salvajes enriquecida con licor de cassis y puré de boniato vainillado.',
    category: 'fondos',
    image: dishDuckMagretImg,
    dailyMenu: true,
    glutenFree: true,
    pairing: 'Syrah de clima fresco'
  },
  {
    id: 'gavioli-ravioli',
    name: 'Raviolón de Langosta del Pacífico',
    price: 48.00,
    description: 'Pasta fresca hecha a mano rellena de carne de langosta salteada al coñac, bañada en bisque sedosa de crustáceos y caviar.',
    category: 'fondos',
    image: dishRavioliLangostaImg,
    pairing: 'Chardonnay Reserva o Rosé Premium'
  },

  // --- POSTRES ---
  {
    id: 'fondant-pistacho',
    name: 'Volcán de Pistacho Selvático',
    price: 18.00,
    description: 'Bizcocho tibio de pistacho de Bronte con centro líquido fundente, helado artesanal de vainilla Bourbon y lluvia de pistachos tostados al cardamomo.',
    category: 'postres',
    image: dishArtisanDessertImg,
    dailyMenu: true,
    vegan: false,
    pairing: 'Vino de postre Sauternes'
  },
  {
    id: 'tiramisu-gold',
    name: 'Tiramisú de Especialidad en Domo',
    price: 16.00,
    description: 'Mascarpone aireado con café geisha infusionado en frío, bizcocho soletilla casero al licor de Amaretto, envuelto en un domo de chocolate oscuro de origen ecuatoriano.',
    category: 'postres',
    image: dishArtisanDessertImg,
    featured: true,
    pairing: 'Espresso de Etiopía o Porto Tawny 20 Años'
  },
  {
    id: 'milhojas-luxe',
    name: 'Milhojas de Vainilla y Frambuesa',
    price: 17.00,
    description: 'Hojaldre caramelizado e hiperfino con capas de crema de vainilla de Madagascar, frambuesas frescas y gel de menta.',
    category: 'postres',
    image: dishMilhojasImg,
    pairing: 'Moscato d’Asti Espumoso'
  },

  // --- BEBIDAS ---
  {
    id: 'cocktail-luxe',
    name: 'Cóctel Signature "Esencia de Oro"',
    price: 22.00,
    description: 'Whisky single malt de 12 años, cordial de higo asado al romero, gotas de bitter artesanal de cacao y un cubo de hielo tallado a mano recubierto de oro de 24k.',
    category: 'bebidas',
    image: dishCraftCocktailImg,
    featured: true,
    glutenFree: true,
    vegan: true
  },
  {
    id: 'macallan-18',
    name: 'Copa de Macallan Double Cask 18 Años',
    price: 36.00,
    description: 'Whisky escocés excepcional añejado en barricas de roble americano y europeo sazonadas con jerez oloroso.',
    category: 'bebidas',
    image: dishMacallan18Img,
    glutenFree: true,
    vegan: true
  },
  {
    id: 'limonada-lavanda',
    name: 'Elixir de Lavanda & Cardamomo (Mocktail)',
    price: 14.00,
    description: 'Exclusiva infusión fría de lavanda provenzal, zumo de limón amarillo siciliano, almíbar de cardamomo orgánico y agua gasificada de manantial.',
    category: 'bebidas',
    image: dishLavandaMocktailImg,
    dailyMenu: true,
    glutenFree: true,
    vegan: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: '"Una experiencia transformadora. No es solo comida, es una narrativa sensorial donde cada detalle, desde la iluminación hasta el maridaje, está cuidadosamente orquestado."',
    author: 'Elena Rodríguez',
    role: 'Crítica Gastronómica',
    image: testimonialElenaImg
  },
  {
    quote: '"El tártaro de atún y el risotto de trufa negra son verdaderas obras de arte culinaria. LUXE ha redefinido lo que significa cenar en un ambiente sofisticado."',
    author: 'Carlos Mendoza',
    role: 'Chef Estrellado & Consultor',
    image: dishTartareImg
  },
  {
    quote: '"Atención al cliente impecable. La bodega de vinos y la sugerencia de maridaje de la sumiller elevaron nuestra cena de aniversario a una noche legendaria."',
    author: 'Sofía Dumont',
    role: 'Directora de Arte & Sommelier Amateur',
    image: dishCraftCocktailImg
  }
];

export const GALLERY_IMAGES = [
  dishWagyuA5Img,
  dishTartareImg,
  dishBurrataImg,
  dishRisottoTrufaImg,
  dishSalmonGlaseadoImg,
  dishDuckMagretImg,
  dishArtisanDessertImg,
  dishCraftCocktailImg
];
