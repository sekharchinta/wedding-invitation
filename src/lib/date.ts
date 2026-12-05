export interface CountdownTime {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

/**
 * Converts a local calendar date & time in a specific IANA timezone (e.g., "Asia/Kolkata")
 * into an exact UTC epoch timestamp (ms), independent of the visitor's browser timezone.
 */
export function getZonedEpochMs(
  dateStr: string,
  timeStr: string,
  timeZone: string
): number {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = (timeStr || '00:00').split(':').map(Number);

  if (!year || !month || !day) {
    return Date.now();
  }

  // Initial UTC guess for the wall-clock date/time
  const utcGuess = Date.UTC(year, month - 1, day, hour || 0, minute || 0, 0);

  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const parts = formatter.formatToParts(new Date(utcGuess));
    const map: Record<string, number> = {};
    for (const part of parts) {
      if (part.type !== 'literal') {
        map[part.type] = Number(part.value);
      }
    }

    const zonedHour = map.hour === 24 ? 0 : map.hour;
    const interpretedAsUtc = Date.UTC(
      map.year,
      map.month - 1,
      map.day,
      zonedHour,
      map.minute,
      map.second
    );

    const offsetMs = interpretedAsUtc - utcGuess;
    return utcGuess - offsetMs;
  } catch {
    // Fallback to local interpretation if timezone string is unsupported
    return new Date(year, month - 1, day, hour || 0, minute || 0, 0).getTime();
  }
}

export function getCountdownRemaining(
  dateStr: string,
  timeStr: string,
  timeZone: string
): CountdownTime {
  const targetMs = getZonedEpochMs(dateStr, timeStr, timeZone);
  const diff = targetMs - Date.now();

  if (diff <= 0) {
    return {
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
    isPast: false,
  };
}
