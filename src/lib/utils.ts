import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatCurrency = (value: number | undefined | null) => 
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0);

export const toDateSafe = (timestamp: any): Date | null => {
    if (!timestamp) return null;
    if (timestamp && typeof timestamp.toDate === 'function') {
        return timestamp.toDate();
    }
    if (timestamp instanceof Date) return timestamp;
    
    const parsedDate = new Date(timestamp);
    return isNaN(parsedDate.getTime()) ? null : parsedDate;
};

export const formatDate = (date: Date | null) => 
  date ? new Date(date).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : '-';