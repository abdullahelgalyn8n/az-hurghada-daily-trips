import test from 'node:test';
import assert from 'node:assert/strict';
import { TOURS, CATEGORIES } from '../data/toursData';
import {
  filterAndSortTours,
  getCategoryCounts,
  calculateBookingTotal,
  validateBookingInput,
  validateContactForm,
  buildWhatsAppBookingUrl,
} from './toursLogic';

test('every category has at least one tour (no empty 0-tour categories)', () => {
  const counts = getCategoryCounts(TOURS, CATEGORIES);
  assert.equal(counts.length, 10);
  for (const cat of counts) {
    assert.ok(cat.count >= 1, `Expected category ${cat.name} to have at least 1 tour, got ${cat.count}`);
  }
});

test('filterAndSortTours filters by category, search query, and sorts by price', () => {
  const safariTours = filterAndSortTours(TOURS, { categoryId: 'desert-safari' });
  assert.equal(safariTours.length, 2);
  assert.ok(safariTours.every((t) => t.categoryId === 'desert-safari'));

  const searchCairo = filterAndSortTours(TOURS, { searchQuery: 'pyramids' });
  assert.ok(searchCairo.length >= 2);

  const sortedAsc = filterAndSortTours(TOURS, { sortBy: 'price-asc' });
  assert.ok(sortedAsc[0].priceEur <= sortedAsc[1].priceEur);
  assert.ok(sortedAsc[1].priceEur <= sortedAsc[sortedAsc.length - 1].priceEur);
});

test('calculateBookingTotal computes adult, 50% child discount, and optional private transfer', () => {
  const res1 = calculateBookingTotal({
    basePriceEur: 23,
    adults: 2,
    children: 2,
    privateTransfer: false,
    currency: 'EUR',
  });
  // 2 adults * 23 = 46; 2 children * 11.5 = 23 -> 69
  assert.equal(res1.adultsTotal, 46);
  assert.equal(res1.childrenTotal, 23);
  assert.equal(res1.totalEur, 69);

  const resWithTransfer = calculateBookingTotal({
    basePriceEur: 20,
    adults: 1,
    children: 0,
    privateTransfer: true,
    currency: 'EUR',
  });
  assert.equal(resWithTransfer.totalEur, 35);
});

test('validateBookingInput enforces required hotel name and date', () => {
  assert.equal(validateBookingInput({ hotelName: '', date: '2026-11-01' }).valid, false);
  assert.equal(validateBookingInput({ hotelName: 'Steigenberger Aqua Magic', date: '' }).valid, false);
  assert.equal(validateBookingInput({ hotelName: 'Steigenberger Aqua Magic', date: '2026-11-01' }).valid, true);
});

test('validateContactForm validates email, subject, and message length', () => {
  const invalid = validateContactForm({
    fullName: 'A',
    email: 'invalid-email',
    subject: '',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    fullName: 'John Doe',
    email: 'john@example.com',
    subject: 'Tour Inquiry',
    message: 'We are arriving in Hurghada next week with 4 adults.',
  });
  assert.equal(valid.valid, true);
});

test('buildWhatsAppBookingUrl generates valid wa.me URL with encoded fields', () => {
  const url = buildWhatsAppBookingUrl({
    tourTitle: 'Hula Hula Island - Tropical Paradise Escape',
    adults: 2,
    children: 1,
    hotelName: 'Sheraton Hurghada',
    date: '2026-11-10',
    totalFormatted: '€57.50',
  });
  assert.ok(url.startsWith('https://wa.me/201068276858?text='));
  assert.ok(decodeURIComponent(url).includes('Hula Hula Island'));
  assert.ok(decodeURIComponent(url).includes('Sheraton Hurghada'));
});
