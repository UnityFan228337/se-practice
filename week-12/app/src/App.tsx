import { useState } from 'react';
import { AvailabilityResult, evaluateAvailability, fmt } from './booking';

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  {
    id: 'a101',
    name: 'Room A-101',
    blocked: false,
    bookings: [{ start: 600, end: 660 }, { start: 840, end: 900 }],
  },
];

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    setResult(evaluateAvailability({
      start,
      durationMinutes: Number(durationMinutes),
      roomBlocked: blocked,
      now,
      bookings: room.bookings,
    }));
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>Duration (minutes)<input type="number" min="0" step="1" value={durationMinutes} onChange={e => setDurationMinutes(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {result && (
        <section className="decision">
          <p className={`result ${result.isAvailable ? 'available' : 'unavailable'}`}>
            isAvailable: {String(result.isAvailable)}
          </p>
          <p>reasonCode: <code>{result.reasonCode}</code></p>
          <p>{result.message}</p>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
