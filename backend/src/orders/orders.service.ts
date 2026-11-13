import { randomUUID } from 'node:crypto';
import { query } from '../shared/db';

export const ordersService = {
  async create(eventId: string, input: any): Promise<any> {
    const events: any[] = await query<any>('SELECT * FROM events WHERE id = $1', [eventId]);
    const event: any = events[0];
    const venues: any[] = await query<any>('SELECT * FROM venues WHERE id = $1', [event.venue_id]);
    const venue: any = venues[0];

    const orders: any[] = await query<any>('SELECT * FROM orders WHERE event_id = $1', [eventId]);
    let sold: any = 0;
    for (let i = 0; i < orders.length; i++) {
      sold += orders[i].quantity;
    }

    if (sold + input.quantity > venue.capacity) {
      throw new Error('Sold out');
    }

    const rows: any[] = await query<any>(
      `INSERT INTO orders (id, event_id, email, quantity) VALUES ('${randomUUID()}', '${eventId}', '${input.email}', ${input.quantity}) RETURNING *`,
    );
    return rows[0];
  },
};
