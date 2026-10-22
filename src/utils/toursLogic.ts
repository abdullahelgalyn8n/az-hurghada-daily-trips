import { TourItem, CategoryItem, COMPANY_INFO } from '../data/toursData';

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'duration-asc';
export type DurationFilter = 'all' | 'short' | 'half-day' | 'full-day';
export type SupportedCurrency = 'EUR' | 'USD' | 'GBP';

export interface TourFilterOptions {
  categoryId?: string;
  searchQuery?: string;
  durationFilter?: DurationFilter;
  sortBy?: SortOption;
  maxPriceEur?: number;
}

export interface CategoryWithCount extends CategoryItem {
  count: number;
}

export interface BookingCalculationInput {
  basePriceEur: number;
  adults: number;
  children: number;
  privateTransfer?: boolean;
  currency?: SupportedCurrency;
}

export interface BookingCalculationResult {
  adultsTotal: number;
  childrenTotal: number;
  transferFee: number;
  totalEur: number;
  displayTotal: number;
  currencySymbol: string;
  currencyCode: SupportedCurrency;
}

const CURRENCY_RATES: Record<SupportedCurrency, { rate: number; symbol: string }> = {
  EUR: { rate: 1, symbol: '€' },
  USD: { rate: 1.09, symbol: '$' },
  GBP: { rate: 0.85, symbol: '£' },
};

export function formatPrice(amountEur: number, currency: SupportedCurrency = 'EUR'): string {
  const info = CURRENCY_RATES[currency] || CURRENCY_RATES.EUR;
  const converted = Math.round(amountEur * info.rate);
  return `${info.symbol}${converted}`;
}

export function filterAndSortTours(tours: TourItem[], options: TourFilterOptions): TourItem[] {
  const {
    categoryId = 'all',
    searchQuery = '',
    durationFilter = 'all',
    sortBy = 'default',
    maxPriceEur,
  } = options;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = tours.filter((tour) => {
    if (categoryId && categoryId !== 'all' && tour.categoryId !== categoryId) {
      return false;
    }

    if (durationFilter && durationFilter !== 'all' && tour.durationBucket !== durationFilter) {
      return false;
    }

    if (typeof maxPriceEur === 'number' && tour.priceEur > maxPriceEur) {
      return false;
    }

    if (normalizedQuery) {
      const searchableText = `${tour.title} ${tour.shortTitle} ${tour.categoryName} ${tour.summary} ${tour.description}`.toLowerCase();
      if (!searchableText.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  if (sortBy === 'price-asc') {
    sorted.sort((a, b) => a.priceEur - b.priceEur);
  } else if (sortBy === 'price-desc') {
    sorted.sort((a, b) => b.priceEur - a.priceEur);
  } else if (sortBy === 'rating-desc') {
    sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
  } else if (sortBy === 'duration-asc') {
    sorted.sort((a, b) => a.durationHours - b.durationHours);
  } else {
    // default: featured first, then by reviewsCount
    sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return sorted;
}

export function getCategoryCounts(tours: TourItem[], categories: CategoryItem[]): CategoryWithCount[] {
  return categories.map((cat) => {
    const count = tours.filter((t) => t.categoryId === cat.id).length;
    return {
      ...cat,
      count,
    };
  });
}

export function calculateBookingTotal(input: BookingCalculationInput): BookingCalculationResult {
  const adults = Math.max(1, Math.floor(input.adults || 1));
  const children = Math.max(0, Math.floor(input.children || 0));
  const currency = input.currency || 'EUR';
  const rateInfo = CURRENCY_RATES[currency] || CURRENCY_RATES.EUR;

  const adultsTotal = adults * input.basePriceEur;
  // Children (under 11) receive 50% discount
  const childUnitPrice = Math.round(input.basePriceEur * 0.5 * 100) / 100;
  const childrenTotal = children * childUnitPrice;
  const transferFee = input.privateTransfer ? 15 : 0;

  const totalEur = Math.round((adultsTotal + childrenTotal + transferFee) * 100) / 100;
  const displayTotal = Math.round(totalEur * rateInfo.rate * 100) / 100;

  return {
    adultsTotal,
    childrenTotal,
    transferFee,
    totalEur,
    displayTotal,
    currencySymbol: rateInfo.symbol,
    currencyCode: currency,
  };
}

export interface BookingValidationInput {
  hotelName: string;
  date: string;
  customerName?: string;
}

export function validateBookingInput(input: BookingValidationInput): { valid: boolean; error?: string } {
  if (!input.hotelName || input.hotelName.trim().length < 2) {
    return { valid: false, error: 'Please enter your hotel or resort name in Hurghada for pickup.' };
  }
  if (!input.date || input.date.trim().length === 0) {
    return { valid: false, error: 'Please select a preferred tour date.' };
  }
  return { valid: true };
}

export interface ContactFormInput {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export function validateContactForm(input: ContactFormInput): { valid: boolean; errors: Partial<Record<keyof ContactFormInput, string>> } {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || !emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.subject || input.subject.trim().length < 2) {
    errors.subject = 'Please specify a subject for your inquiry.';
  }
  if (!input.message || input.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppBookingUrl(params: {
  tourTitle: string;
  adults: number;
  children: number;
  hotelName: string;
  date: string;
  totalFormatted: string;
  customerName?: string;
}): string {
  const lines = [
    `Hello ${COMPANY_INFO.brandName}! I would like to book a tour:`,
    `• Tour: ${params.tourTitle}`,
    `• Guests: ${params.adults} Adult(s), ${params.children} Child(ren)`,
    `• Hotel: ${params.hotelName.trim()}`,
    `• Date: ${params.date}`,
    `• Estimated Total: ${params.totalFormatted}`,
  ];
  if (params.customerName?.trim()) {
    lines.push(`• Name: ${params.customerName.trim()}`);
  }
  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
}
