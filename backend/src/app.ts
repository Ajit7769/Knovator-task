import express from 'express';
import cors from 'cors';
import vehiclesRouter from './routes/vehicles';
import bookingsRouter from './routes/bookings';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/vehicles', vehiclesRouter);
app.use('/api/bookings', bookingsRouter);

app.get('/', (req, res) => res.json({ ok: true }));

export default app;
