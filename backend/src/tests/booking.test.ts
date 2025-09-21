import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app';
import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';

jest.setTimeout(30000);

beforeAll(async () => {
  await mongoose.connect(
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fleetlink',
    { useNewUrlParser: true, useUnifiedTopology: true } as any
  );
});

afterEach(async () => {
  await Vehicle.deleteMany({});
  await Booking.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Booking API', () => {
  it('creates a booking when available', async () => {
    const vehicle = await Vehicle.create({ name: 'Trk', capacityKg: 1000, tyres: 4 });
    const start = '2025-02-01T08:00:00Z';

    const res = await request(app)
      .post('/api/bookings/book-vehicle')
      .send({
        vehicleId: vehicle._id,
        fromPincode: '100000',
        toPincode: '100010',
        startTime: start,
        customerId: 'cust1'
      });

    expect(res.status).toBe(201);
    expect(String(res.body.booking.vehicleId)).toBe(String(vehicle._id)); // ✅ note: booking nested
  });

  it('rejects booking when conflict exists', async () => {
    const vehicle = await Vehicle.create({ name: 'Trk', capacityKg: 1000, tyres: 4 });
    const startA = new Date('2025-02-01T08:00:00Z');
    const endA = new Date(startA.getTime() + 2 * 60 * 60 * 1000);
    await Booking.create({
      vehicleId: vehicle._id,
      fromPincode: '1',
      toPincode: '2',
      startTime: startA,
      endTime: endA,
      customerId: 'c'
    });

    const res = await request(app)
      .post('/api/bookings/book-vehicle') // ✅ correct route
      .send({
        vehicleId: vehicle._id,
        fromPincode: '10',
        toPincode: '12',
        startTime: '2025-02-01T09:00:00Z',
        customerId: 'c2'
      });

    expect(res.status).toBe(409); // ✅ conflict status
  });
});
