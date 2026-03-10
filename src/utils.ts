import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const NOTE_COLORS: Record<string, string> = {
  yellow: 'bg-yellow-100 border-yellow-200 text-yellow-900',
  blue: 'bg-blue-100 border-blue-200 text-blue-900',
  green: 'bg-green-100 border-green-200 text-green-900',
  pink: 'bg-pink-100 border-pink-200 text-pink-900',
  purple: 'bg-purple-100 border-purple-200 text-purple-900',
  orange: 'bg-orange-100 border-orange-200 text-orange-900',
};

export const NOTE_COLORS_HOVER: Record<string, string> = {
  yellow: 'hover:bg-yellow-200',
  blue: 'hover:bg-blue-200',
  green: 'hover:bg-green-200',
  pink: 'hover:bg-pink-200',
  purple: 'hover:bg-purple-200',
  orange: 'hover:bg-orange-200',
};

export function generateId() {
  return Math.random().toString(36).substring(2, 9);
}
