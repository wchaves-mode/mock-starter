import { Router } from 'express';
import { ordersService } from './orders.service';

export const ordersRouter = Router();

ordersRouter.post('/events/:id/orders', async (req, res, next) => {
  try {
    const order = await ordersService.create(req.params.id, req.body);
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});
