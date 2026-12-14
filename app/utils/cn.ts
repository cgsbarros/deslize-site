import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Junta classes do Tailwind sem conflito (usado pelos componentes do Inspira UI).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
