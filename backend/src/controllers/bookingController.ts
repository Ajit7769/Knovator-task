import { Request, Response } from 'express';
import Booking from '../models/Booking';
import Vehicle from '../models/Vehicle';
import { estimatedRideDurationHours } from '../utils/duration';

export async function createBooking(req: Request, res: Response) {
  try {
    const { vehicleId, fromPincode, toPincode, startTime: startTimeStr, customerId } = req.body;

    if (!vehicleId) {
      return res.status(400).json({
        success: false,
        message: 'Vehicle ID is missing. Please select a vehicle to continue.'
      });
    }

    if (!fromPincode || !toPincode || !startTimeStr || !customerId) {
      return res.status(400).json({
        success: false,
        message: 'Required details are missing. Please provide pickup pincode, drop pincode, start time, and customer ID.'
      });
    }

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'The selected vehicle does not exist or is no longer available.'
      });
    }

    const startTime = new Date(startTimeStr);
    if (Number.isNaN(startTime.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'The provided start time is invalid. Please select a valid date and time.'
      });
    }

    const durationHours = estimatedRideDurationHours(fromPincode, toPincode);
    const endTime = new Date(startTime.getTime() + durationHours * 60 * 60 * 1000);

    // Check for overlapping booking
    const conflict = await Booking.findOne({
      vehicleId: vehicle._id,
      $expr: {
        $and: [
          { $lt: ['$startTime', endTime] },
          { $gt: ['$endTime', startTime] }
        ]
      }
    }).lean();

    if (conflict) {
      return res.status(409).json({
        success: false,
        message: 'This vehicle is already booked for the requested time slot. Please choose another vehicle or adjust the time.'
      });
    }

    const booking = await Booking.create({
      vehicleId: vehicle._id,
      fromPincode,
      toPincode,
      startTime,
      endTime,
      customerId
    });

    return res.status(201).json({
      success: true,
      message: `Your booking for vehicle "${vehicle.name}" has been successfully Book.`,
      booking
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err?.message || 'An unexpected error occurred while creating the booking. Please try again later.'
    });
  }
}
