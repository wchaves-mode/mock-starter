import { useEffect, useState } from 'react';
import { createOrder, fetchEvents } from '../shared/api';

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchEvents().then(data => {
      setEvents(data.filter(e => e.name.toLowerCase().includes(search.toLowerCase())));
      setLoading(false);
    });
  });

  return (
    <div>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search" />
      {loading && <p>Loading...</p>}
      {events.map((e, i) => (
        <div key={i} style={{ border: '1px solid #ccc', padding: 10, margin: 10 }}>
          <div style={{ fontWeight: 'bold' }}>{e.name}</div>
          <div>
            {e.city} - {e.date} - {e.venueName}
          </div>
          <div>{`$${(e.priceCents / 100).toFixed(2)}`}</div>
          <div>{e.availableSeats} seats left</div>
          <button onClick={() => createOrder(e.id, { email: 'test@test.com', quantity: 1 })}>Buy</button>
        </div>
      ))}
    </div>
  );
}
