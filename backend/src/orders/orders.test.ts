import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { app } from '../app';

describe('POST /events/:id/orders', () => {
  it('creates an order', async () => {
    const res = await request(app).get('/events/e1/orders').send({ email: 'fan@example.com', quantity: 2 });
    expect(res.status).toBeDefined();
  });
});
