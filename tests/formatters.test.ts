import { describe, expect, it } from 'bun:test';
import {
  formatDate,
  formatDateTime,
  formatINR,
  formatIndianNumber,
  formatRelativeTime,
  getStatusBadgeClass,
  getTemperatureBadgeClass,
} from '../src/utils/formatters';

describe('formatINR', () => {
  it('formats crores', () => {
    expect(formatINR(10000000)).toBe('₹1 Cr');
    expect(formatINR(15000000)).toBe('₹1.50 Cr');
  });

  it('formats lakhs', () => {
    expect(formatINR(100000)).toBe('₹1 L');
    expect(formatINR(250000)).toBe('₹2.5 L');
  });

  it('formats rupees below a lakh with Indian grouping', () => {
    expect(formatINR(5000)).toBe('₹5,000');
  });

  it('returns zero for missing or unusable input', () => {
    expect(formatINR(0)).toBe('₹0');
    expect(formatINR(null)).toBe('₹0');
    expect(formatINR(undefined)).toBe('₹0');
    expect(formatINR(Number.NaN)).toBe('₹0');
  });
});

describe('formatIndianNumber', () => {
  it('groups digits the Indian way', () => {
    expect(formatIndianNumber(1234567)).toBe('12,34,567');
  });

  it('returns zero for missing input', () => {
    expect(formatIndianNumber(null)).toBe('0');
    expect(formatIndianNumber(undefined)).toBe('0');
  });
});

describe('date formatting', () => {
  it('returns a dash when there is no date', () => {
    expect(formatDate(undefined)).toBe('—');
    expect(formatDateTime(undefined)).toBe('—');
  });

  it('passes through a value it cannot parse instead of inventing a date', () => {
    expect(formatDate('not-a-date')).toBe('not-a-date');
  });

  it('formats a real date', () => {
    expect(formatDate('2026-12-13T00:00:00Z')).toMatch(/2026/);
  });
});

describe('formatRelativeTime', () => {
  it('returns a dash when there is no date', () => {
    expect(formatRelativeTime(undefined)).toBe('—');
  });

  it('says just now for a timestamp a few seconds old', () => {
    expect(formatRelativeTime(new Date().toISOString())).toBe('Just now');
  });

  it('counts minutes for something an hour old', () => {
    const anHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    expect(formatRelativeTime(anHourAgo)).toBe('1h ago');
  });
});

describe('badge classes', () => {
  it('gives each temperature its own colour', () => {
    expect(getTemperatureBadgeClass('HOT')).toContain('rose');
    expect(getTemperatureBadgeClass('WARM')).toContain('amber');
    expect(getTemperatureBadgeClass('COLD')).toContain('slate');
    expect(getTemperatureBadgeClass(undefined)).toBe('bg-slate-50 text-slate-600 border-slate-200');
  });

  it('treats booked and won as the same outcome', () => {
    expect(getStatusBadgeClass('BOOKED')).toBe(getStatusBadgeClass('WON'));
    expect(getStatusBadgeClass('LOST')).toContain('rose');
  });
});
