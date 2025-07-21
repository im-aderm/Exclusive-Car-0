import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(name?: string | null, fallback?: string | null) {
    if (!name && fallback) {
        const emailPrefix = fallback.split('@')[0];
        return emailPrefix.substring(0, 2).toUpperCase();
    }
    if (!name) return '??';
    
    const names = name.trim().split(' ');
    if (names.length === 1 && names[0].length > 0) {
        return names[0].substring(0, 2).toUpperCase();
    }
    if (names.length > 1) {
        const firstInitial = names[0][0];
        const lastInitial = names[names.length - 1][0];
        return `${firstInitial}${lastInitial}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}
