import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Trip Coordinator API' });
});

export default router;
