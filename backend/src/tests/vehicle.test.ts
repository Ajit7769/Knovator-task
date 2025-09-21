import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app';
import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';

// 🔑 Increase Jest timeout to avoid hook timeouts (default is 5s)
jest.setTimeout(30000);

beforeAll(async () => {
  await mongoose.connect(
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fleetlink',
    { useNewUrlParser: true, useUnifiedTopology: true } as any
  );
});

afterEach(async () => {
  // Clean up DB after each test to avoid conflicts
  await Vehicle.deleteMany({});
  await Booking.deleteMany({});
});

afterAll(async () => {
  // Drop DB to remove any leftover collections
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

it('creates a vehicle', async () => {
  const res = await request(app)
    .post('/api/vehicles/add-vehicle')
    .send({ name: 'Truck A', capacityKg: 1000, tyres: 6 });

  expect(res.status).toBe(201);
  expect(res.body.success).toBe(true);
  expect(res.body.vehicle).toBeDefined();
  expect(res.body.vehicle.name).toBe('Truck A');  // ✅ correct path
});
it('filters out vehicles with overlapping bookings', async () => {
  // Create a vehicle
  const vehicle = await Vehicle.create({
    name: 'Trk',
    capacityKg: 1000,
    tyres: 4
  });

  // Create an existing booking for that vehicle
  const start = new Date('2025-01-01T10:00:00Z');
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  await Booking.create({
    vehicleId: vehicle._id,
    fromPincode: '100000',
    toPincode: '100002',
    startTime: start,
    endTime: end,
    customerId: 'c1'
  });

  // Make an availability request that overlaps with the booking
  const res = await request(app)
    .get('/api/vehicles/available')
    .query({
      capacityRequired: 500,
      fromPincode: '100003',
      toPincode: '100004',
      startTime: '2025-01-01T11:00:00Z' // Overlaps existing booking
    });

  expect(res.status).toBe(200);
  expect(Array.isArray(res.body.available)).toBe(true);
  expect(res.body.available.length).toBe(0); // ✅ Should return no vehicles
});
