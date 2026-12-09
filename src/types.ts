/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'entradas' | 'fondos' | 'bebidas' | 'postres';
  image: string;
  featured?: boolean;
  dailyMenu?: boolean;
  spicy?: boolean;
  glutenFree?: boolean;
  vegan?: boolean;
  pairing?: string; // recommended drink/wine pairing
}

export interface TableState {
  id: string;
  capacity: number;
  status: 'available' | 'booked' | 'selected';
  x: number; // percentage layout X
  y: number; // percentage layout Y
  label: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  section: 'terraza' | 'salon' | 'cava' | 'barra';
  tableId?: string;
  specialRequests?: string;
  confirmationCode: string;
  createdAt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
}
