import { Router, Request, Response } from 'express';
import controller from './controller/index';
const router = Router();

router.post('/bookings/reserve', async (req: Request, res: Response) => {
    const { event_id, user_id } = req.body;
    const booking = await controller.reserve(event_id, user_id);
    res.json(booking);
});

export default router;