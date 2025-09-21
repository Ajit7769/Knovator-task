import { Schema, model } from 'mongoose';

export interface IVehicle {
  name: string;
  capacityKg: number;
  tyres: number;
  createdAt?: Date;
}

const VehicleSchema = new Schema<IVehicle>({
  name: { type: String, required: true },
  capacityKg: { type: Number, required: true },
  tyres: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default model<IVehicle>('Vehicle', VehicleSchema);
