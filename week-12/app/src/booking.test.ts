import { describe, expect, test } from 'vitest';
import { evaluateAvailability } from './booking';

const bookings = [{ start: 600, end: 660 }, { start: 840, end: 900 }];

describe('Smart Campus availability contract', () => {
  test('T1: valid free interval', () => {
    expect(evaluateAvailability({ start: '11:30', durationMinutes: 60, roomBlocked: false, now: '09:00', bookings }))
      .toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  test('T2: overlap with B1', () => {
    expect(evaluateAvailability({ start: '10:30', durationMinutes: 60, roomBlocked: false, now: '09:00', bookings }))
      .toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
  });
  test('T3: blocked room', () => {
    expect(evaluateAvailability({ start: '11:30', durationMinutes: 60, roomBlocked: true, now: '09:00', bookings }))
      .toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });
  test('T4: zero duration', () => {
    expect(evaluateAvailability({ start: '11:30', durationMinutes: 0, roomBlocked: false, now: '09:00', bookings }))
      .toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });
  test('T5: duration too long', () => {
    expect(evaluateAvailability({ start: '11:30', durationMinutes: 121, roomBlocked: false, now: '09:00', bookings }))
      .toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  });
  test('T6: past start', () => {
    expect(evaluateAvailability({ start: '08:00', durationMinutes: 30, roomBlocked: false, now: '09:00', bookings }))
      .toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });
  test('T7: adjacent to B2', () => {
    expect(evaluateAvailability({ start: '13:00', durationMinutes: 60, roomBlocked: false, now: '09:00', bookings }))
      .toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  test('T8: booking data unchanged', () => {
    const before = structuredClone(bookings);
    evaluateAvailability({ start: '11:30', durationMinutes: 60, roomBlocked: false, now: '09:00', bookings });
    expect(bookings).toEqual(before);
  });
});
