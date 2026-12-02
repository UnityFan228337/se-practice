export type Interval = { start: number; end: number };

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
};

export type AvailabilityResult = {
  isAvailable: boolean;
  reasonCode: 'invalid_time' | 'past_time' | 'too_long' | 'room_blocked' | 'overlap' | 'available';
  message: string;
};

export type SmartCampusRequest = {
  start: string;
  durationMinutes: number;
  roomBlocked: boolean;
  now: string;
  bookings: Interval[];
};

export const toMinutes = (value: string): number => {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return Number.NaN;
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};

export function evaluateAvailability({
  start,
  durationMinutes,
  roomBlocked,
  now,
  bookings,
}: SmartCampusRequest): AvailabilityResult {
  const startMinutes = toMinutes(start);
  const nowMinutes = toMinutes(now);
  const end = startMinutes + durationMinutes;

  if (!Number.isFinite(startMinutes) || !Number.isFinite(nowMinutes)
      || !Number.isInteger(durationMinutes) || durationMinutes <= 0 || end > 1440) {
    return { isAvailable: false, reasonCode: 'invalid_time', message: 'Enter a duration from 1 to 120 minutes.' };
  }
  if (startMinutes <= nowMinutes) {
    return { isAvailable: false, reasonCode: 'past_time', message: 'Choose a start time later than now.' };
  }
  if (durationMinutes > 120) {
    return { isAvailable: false, reasonCode: 'too_long', message: 'A booking can last at most 120 minutes.' };
  }
  if (roomBlocked) {
    return { isAvailable: false, reasonCode: 'room_blocked', message: 'Room A-101 is blocked.' };
  }

  for (const booking of bookings) {
    if (startMinutes < booking.end && end > booking.start) {
      return {
        isAvailable: false,
        reasonCode: 'overlap',
        message: `Overlaps the booking ${fmt(booking.start)}-${fmt(booking.end)}.`,
      };
    }
  }

  return {
    isAvailable: true,
    reasonCode: 'available',
    message: `Room A-101 is available ${fmt(startMinutes)}-${fmt(end)}.`,
  };
}

export const fmt = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
