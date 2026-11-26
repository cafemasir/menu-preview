import type { Category, MenuItem } from '../types';

const photo = (name: string) => `${import.meta.env.BASE_URL}photos/${name}.webp`;

export const categories: Category[] = [
  {
    id: 'hot-coffee',
    title: 'قهوه‌ی گرم',
    subtitle: 'اسپرسو و آیتم‌های دارای شیر',
    emoji: '☕',
  },
  {
    id: 'cold-coffee',
    title: 'قهوه‌ی سرد',
    subtitle: 'اسپرسو و آیتم‌های دارای شیر',
    emoji: '🧊',
  },
  {
    id: 'tea',
    title: 'دمنوش و چای',
    subtitle: 'آرام و کم‌کافئین',
    emoji: '🍵',
  },
  {
    id: 'dessert',
    title: 'کیک',
    subtitle: 'شیرینیِ روز',
    emoji: '🍰',
  },
];

export const products: MenuItem[] = [
  { id: 'sample-latte', name: 'لاته', price: 123000, categoryId: 'hot-coffee',
    description: 'اسپرسو و شیر با بافت نرم', emoji: '☕', image: photo('latte') },
  { id: 'sample-iced', name: 'آیس لاته', price: 136000, categoryId: 'cold-coffee',
    description: 'اسپرسو، شیر سرد و یخ', emoji: '🧊', image: photo('iced') },
  { id: 'sample-tea', name: 'چای نعناع', price: 74000, categoryId: 'tea',
    description: 'چای دم‌کرده با نعناع', emoji: '🍵', image: photo('tea') },
  { id: 'sample-cake', name: 'چیزکیک توت', price: 158000, categoryId: 'dessert',
    description: 'کیک پنیر با سس توت', emoji: '🍰', image: photo('cake') },
];
