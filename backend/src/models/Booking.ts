import { Schema, model } from 'mongoose';

export interface IBooking {
  vehicleId: any;
  fromPincode: string;
  toPincode: string;
  startTime: Date;
  endTime: Date;
  customerId: string;
  createdAt?: Date;
}

const BookingSchema = new Schema<IBooking>({
  vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  fromPincode: { type: String, required: true },
  toPincode: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  customerId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default model<IBooking>('Booking', BookingSchema);
