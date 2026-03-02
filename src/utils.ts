import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'USD') {
  return new Intl.NumberFormat(currency === 'IQD' ? 'ar-IQ' : 'en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: currency === 'IQD' ? 0 : 2,
  }).format(amount);
}

export function calculateTrueCost(
  directCost: number, 
  overheadPerPlate: number, 
  kitchenProfile: 'light' | 'medium' | 'heavy' = 'medium',
  packagingProfile: 'dine-in' | 'takeaway' | 'delivery' = 'dine-in'
) {
  // Simple allocation logic based on profiles
  const kitchenLoadMultipliers = { light: 0.05, medium: 0.10, heavy: 0.20 };
  const packagingCosts = { 'dine-in': 0.1, 'takeaway': 0.5, 'delivery': 1.0 };
  
  const kitchenLoad = directCost * kitchenLoadMultipliers[kitchenProfile];
  const packaging = packagingCosts[packagingProfile];
  const washing = packagingProfile === 'dine-in' ? 0.2 : 0.05;
  const waste = directCost * 0.05; // 5% default waste allocation

  return directCost + kitchenLoad + packaging + washing + waste + overheadPerPlate;
}
