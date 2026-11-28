import { useState, useEffect } from 'react';

export function useLiveDateTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const weekdayDate = now.toLocaleDateString('en-US', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const timeString = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const todayStandard = now.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const todayShort = now.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  });

  return { weekdayDate, timeString, todayStandard, todayShort, now };
}

export function getTodayDateString(): string {
  const d = new Date();
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayShortString(): string {
  const d = new Date();
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  });
}

function parseDateOnly(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();
  if (!trimmed || trimmed.toLowerCase() === 'today') {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }
  const parsed = new Date(trimmed);
  if (isNaN(parsed.getTime())) return null;
  parsed.setHours(0, 0, 0, 0);
  return parsed;
}

export function isDateToday(dateStr?: string): boolean {
  if (!dateStr) return false;
  if (dateStr.trim().toLowerCase() === 'today') return true;
  const d = parseDateOnly(dateStr);
  if (!d) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d.getTime() === today.getTime();
}

export function isDatePrevious(dateStr?: string): boolean {
  const d = parseDateOnly(dateStr);
  if (!d) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d.getTime() < today.getTime();
}

export function isDateUpcoming(dateStr?: string): boolean {
  const d = parseDateOnly(dateStr);
  if (!d) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d.getTime() > today.getTime();
}

export function parseEventStartDateTime(dateStr?: string, timeRangeStr?: string): Date | null {
  if (!dateStr) return null;
  try {
    const base = new Date(dateStr);
    if (isNaN(base.getTime())) return null;

    if (timeRangeStr) {
      const startPart = timeRangeStr.split('-')[0]?.trim();
      const match = startPart?.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
      if (match) {
        let hours = parseInt(match[1], 10);
        const mins = parseInt(match[2], 10);
        const meridiem = match[3]?.toUpperCase();
        if (meridiem === 'PM' && hours < 12) hours += 12;
        if (meridiem === 'AM' && hours === 12) hours = 0;
        base.setHours(hours, mins, 0, 0);
      }
    }
    return base;
  } catch {
    return null;
  }
}
