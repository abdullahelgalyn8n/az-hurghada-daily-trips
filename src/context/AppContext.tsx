import React, { createContext, useContext, useState, useEffect } from 'react';
import { SupportedCurrency } from '../utils/toursLogic';
import { TESTIMONIALS, TestimonialItem } from '../data/toursData';

export type SupportedLanguage = 'en' | 'ar' | 'de' | 'ru';

export interface ConfirmedBooking {
  id: string;
  tourId: string;
  tourSlug: string;
  tourTitle: string;
  tourImage: string;
  adults: number;
  children: number;
  hotelName: string;
  date: string;
  totalFormatted: string;
  createdAt: string;
  customerName?: string;
}

interface AppContextValue {
  currency: SupportedCurrency;
  setCurrency: (c: SupportedCurrency) => void;
  language: SupportedLanguage;
  setLanguage: (l: SupportedLanguage) => void;
  wishlistIds: string[];
  toggleWishlist: (tourId: string) => void;
  bookings: ConfirmedBooking[];
  addBooking: (b: Omit<ConfirmedBooking, 'id' | 'createdAt'>) => ConfirmedBooking;
  reviews: TestimonialItem[];
  addReview: (r: Omit<TestimonialItem, 'id' | 'date' | 'initial'>) => void;
  activeBookingModalTourSlug: string | null;
  setActiveBookingModalTourSlug: (slug: string | null) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<SupportedCurrency>('EUR');
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('igt_wishlist');
      return saved ? JSON.parse(saved) : ['tour-7', 'tour-1'];
    } catch {
      return ['tour-7', 'tour-1'];
    }
  });
  const [bookings, setBookings] = useState<ConfirmedBooking[]>(() => {
    try {
      const saved = localStorage.getItem('igt_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [reviews, setReviews] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [activeBookingModalTourSlug, setActiveBookingModalTourSlug] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('igt_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('igt_bookings', JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  const toggleWishlist = (tourId: string) => {
    setWishlistIds((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const addBooking = (input: Omit<ConfirmedBooking, 'id' | 'createdAt'>): ConfirmedBooking => {
    const newBooking: ConfirmedBooking = {
      ...input,
      id: `IGT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const addReview = (input: Omit<TestimonialItem, 'id' | 'date' | 'initial'>) => {
    const newReview: TestimonialItem = {
      ...input,
      id: `rev-${Date.now()}`,
      initial: input.name.trim().charAt(0).toUpperCase() || 'T',
      date: 'October 2026',
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        language,
        setLanguage,
        wishlistIds,
        toggleWishlist,
        bookings,
        addBooking,
        reviews,
        addReview,
        activeBookingModalTourSlug,
        setActiveBookingModalTourSlug,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
