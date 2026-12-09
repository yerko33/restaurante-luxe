/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Testimonial } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_luxe_dining_1796504925021.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // --- ENTRADAS ---
  {
    id: 'wagyu-a5',
    name: 'Wagyu A5 Parrillado',
    price: 85.00,
    description: 'Corte premium marmoleado con sales del Himalaya, acompañado de puré de chirivía ahumado y brotes orgánicos.',
    category: 'entradas',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfDiXS5nT91u8zYTqjeMeDFiM8ZdoRENZZydRKSDsf4oYafrN7f60L_KitdDw3iT2dQbhabYXGJdtBP0WkFGy-M2d092A5O3QkiPcQOMzdHCF370Rm8y7hPnkCl8FmYUTRsnSB5Ix3taR66QxxL9QwFbuyDjmgqhlBj9JCuNOEBkoVz8-JLQFpCO4uAMoRQxBahAwXWtqlSDtVvW4IPOnlpoUNibfGX3MeyqRswLh78mhCnfgKMJt5W0xujnIQ3mlh5WIHhB1MaEs',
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
    image: '/src/assets/images/dish_tartare_seafood_1796504924494.jpg',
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
    image: '/src/assets/images/dish_tartare_seafood_1796504924494.jpg',
    glutenFree: true,
    pairing: 'Vino Blanco Albariño Gallego'
  },
  {
    id: 'caprese-luxe',
    name: 'Burrata de Búfala & Oro',
    price: 26.00,
    description: 'Queso burrata artesanal con lámina de oro de 24k, pesto de pistacho siciliano, tomates heirloom confitados y reducción balsámica de Módena de 25 años.',
    category: 'entradas',
    image: '/src/assets/images/dish_burrata_artisan_1796504926463.jpg',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdFwhiYGqavD3TWq5g-i2ylcYv5W7WADQ9CoxbZrD5uFgD3FKdZarhI0cg2OZCoOQS3ZSas2x7m3b9tpBljwUCXRQVRhSjU1_u88s6Tb8taJBHrO8j-9HE5zHgtp5yGpM4joc5WTUI8s_8eyPxYfCvxVxL1IavWSe6sn6uRfY3-MDlSPdO4O-lvUnz2658100H3cxnApiDrxVKfLczJWL-k4dqtMe3KgyJAG-Nr5kqebAspFtrUwb58FqQsIqRPcY4sPfy5f28KiI',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyru88Ez1pMgEJcyyPcLhJKDaEn55D4OhPBjn03Nb0VTfLt_lkt6SgiI1na6Hi5KWgxH0cg3QEDgM13SnjJgz5xV71ovLYvk2I25b2pX80dVKbkcxDTIfxTFW4a84lxBuWYAx1QBmye1jmBvxIMhjq79REBe1orxVLMZEjD9ndIjd-XQoRBI4zOq09fHLyvaT_w-kcE71VJEuf2VU9jWclj1HeHEvxnE7GAzmCy0nH7mq-FKA3tasat4WteHUhqVHYQdsGHtAwwD4',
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
    image: '/src/assets/images/dish_duck_magret_1796504925184.jpg',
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
    image: '/src/assets/images/dish_burrata_artisan_1796504926463.jpg',
    pairing: 'Chardonnay Reserva o Rosé Premium'
  },

  // --- POSTRES ---
  {
    id: 'fondant-pistacho',
    name: 'Volcán de Pistacho Selvático',
    price: 18.00,
    description: 'Bizcocho tibio de pistacho de Bronte con centro líquido fundente, helado artesanal de vainilla Bourbon y lluvia de pistachos tostados al cardamomo.',
    category: 'postres',
    image: '/src/assets/images/dish_artisan_dessert_1796504925395.jpg',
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
    image: '/src/assets/images/dish_artisan_dessert_1796504925395.jpg',
    featured: true,
    pairing: 'Espresso de Etiopía o Porto Tawny 20 Años'
  },
  {
    id: 'milhojas-luxe',
    name: 'Milhojas de Vainilla y Frambuesa',
    price: 17.00,
    description: 'Hojaldre caramelizado e hiperfino con capas de crema de vainilla de Madagascar, frambuesas frescas y gel de menta.',
    category: 'postres',
    image: '/src/assets/images/dish_artisan_dessert_1796504925395.jpg',
    pairing: 'Moscato d’Asti Espumoso'
  },

  // --- BEBIDAS ---
  {
    id: 'cocktail-luxe',
    name: 'Cóctel Signature "Esencia de Oro"',
    price: 22.00,
    description: 'Whisky single malt de 12 años, cordial de higo asado al romero, gotas de bitter artesanal de cacao y un cubo de hielo tallado a mano recubierto de oro de 24k.',
    category: 'bebidas',
    image: '/src/assets/images/dish_craft_cocktail_1796504925812.jpg',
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
    image: '/src/assets/images/dish_craft_cocktail_1796504925812.jpg',
    glutenFree: true,
    vegan: true
  },
  {
    id: 'limonada-lavanda',
    name: 'Elixir de Lavanda & Cardamomo (Mocktail)',
    price: 14.00,
    description: 'Exclusiva infusión fría de lavanda provenzal, zumo de limón amarillo siciliano, almíbar de cardamomo orgánico y agua gasificada de manantial.',
    category: 'bebidas',
    image: '/src/assets/images/dish_craft_cocktail_1796504925812.jpg',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4ZuHKbR4PjZcliyLPpAjDlknrnmcgx8ngQo-GW63sDhm8QYVjXBoBAdC2C7zoJHSKli07v6aWJzxvN-N8uHYX6ZF_gjqchA6C-r77ImyHeqSdhC8-oRSPSdOMPbnMdllMsl-wXLEQ-KJ4zewTm_6KiNWE6WuD64Qj-mq6NkSG1hnr3cGMgX4hQ0zd36BeYZm5VWFJpndadpIOHWKRlpC7ZGBR0abSbtWgf1BFE8fqB0NL04RyClR7dPdu26jTJZxFofL8PVqAaUQ'
  },
  {
    quote: '"El tártaro de atún y el risotto de trufa negra son verdaderas obras de arte culinaria. LUXE ha redefinido lo que significa cenar en un ambiente sofisticado."',
    author: 'Carlos Mendoza',
    role: 'Chef Estrellado & Consultor',
    image: '/src/assets/images/dish_tartare_seafood_1796504924494.jpg'
  },
  {
    quote: '"Atención al cliente impecable. La bodega de vinos y la sugerencia de maridaje de la sumiller elevaron nuestra cena de aniversario a una noche legendaria."',
    author: 'Sofía Dumont',
    role: 'Directora de Arte & Sommelier Amateur',
    image: '/src/assets/images/dish_craft_cocktail_1796504925812.jpg'
  }
];

export const GALLERY_IMAGES = [
  '/src/assets/images/hero_luxe_dining_1796504925021.jpg',
  '/src/assets/images/dish_tartare_seafood_1796504924494.jpg',
  '/src/assets/images/dish_burrata_artisan_1796504926463.jpg',
  '/src/assets/images/dish_duck_magret_1796504925184.jpg',
  '/src/assets/images/dish_artisan_dessert_1796504925395.jpg',
  '/src/assets/images/dish_craft_cocktail_1796504925812.jpg'
];
