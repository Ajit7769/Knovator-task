import { Request, Response } from 'express';
import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';
import { estimatedRideDurationHours } from '../utils/duration';

export async function createVehicle(req: Request, res: Response) {
  try {
    const { name, capacityKg, tyres } = req.body;

    if (!name || typeof name !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Name is required and must be a string'
      });
    }

    if (capacityKg == null || typeof capacityKg !== 'number') {
      return res.status(400).json({
        success: false,
        message: 'capacityKg is required and must be a number'
      });
    }

    if (tyres == null || typeof tyres !== 'number') {
      return res.status(400).json({
        success: false,
        message: 'tyres is required and must be a number'
      });
    }

    const vehicle = await Vehicle.create({ name, capacityKg, tyres });

    return res.status(201).json({
      success: true,
      message: 'Vehicle created successfully',
      vehicle
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err?.message || 'Failed to create vehicle'
    });
  }
}

export async function getAvailableVehicles(req: Request, res: Response) {
  try {
    const capacityRequired = Number(req.query.capacityRequired || 0);
    const fromPincode = String(req.query.fromPincode || '');
    const toPincode = String(req.query.toPincode || '');
    const startTimeStr = String(req.query.startTime || '');

    if (!fromPincode || !toPincode || !startTimeStr) {
      return res.status(400).json({
        success: false,
        message: 'fromPincode, toPincode and startTime are required'
      });
    }

    const startTime = new Date(startTimeStr);
    if (Number.isNaN(startTime.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid startTime format'
      });
    }

    const durationHours = estimatedRideDurationHours(fromPincode, toPincode);
    const endTime = new Date(startTime.getTime() + durationHours * 60 * 60 * 1000);

    const candidates = await Vehicle.find({ capacityKg: { $gte: capacityRequired } }).lean();
    const candidateIds = candidates.map(v => v._id);

    const overlapping = await Booking.find({
      vehicleId: { $in: candidateIds },
      $expr: {
        $and: [
          { $lt: ['$startTime', endTime] },
          { $gt: ['$endTime', startTime] }
        ]
      }
    }).lean().catch(() => []);

    const busy = new Set(overlapping.map((b: any) => String(b.vehicleId)));
    const available = candidates
      .filter(v => !busy.has(String(v._id)))
      .map(v => ({ ...v, estimatedRideDurationHours: durationHours }));

    return res.status(200).json({
      success: true,
      message: available.length
        ? 'Available vehicles fetched successfully'
        : 'No vehicles available for the given criteria',
      available
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err?.message || 'Failed to fetch available vehicles'
    });
  }
}
