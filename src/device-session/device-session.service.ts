
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DeviceSession, DeviceSessionDocument } from './schemas/device-session.schema';

@Injectable()
export class DeviceSessionService {
  constructor(
    @InjectModel(DeviceSession.name)
    private readonly deviceModel: Model<DeviceSessionDocument>,
  ) {}

  // CREATE: Unity registers a device
  async create(code: string) {
    return this.deviceModel.create({
      code,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });
  }

  // READ: Unity polls for authentication
  async findByCode(code: string) {
    const device = await this.deviceModel.findOne({
      code,
      expiresAt: { $gt: new Date() },
    });

    if (!device) {
      throw new NotFoundException('Device session not found or expired');
    }

    return {
      authenticated: device.authenticated,
      token: device.token,
    };
  }

  // UPDATE: Next.js submits the authenticated token
  async update(code: string, token: string) {
    const device = await this.deviceModel.findOneAndUpdate(
      {
        code,
        authenticated: false,
        expiresAt: { $gt: new Date() },
      },
      {
        $set: {
          token,
          authenticated: true,
        },
      },
      { new: true },
    );

    if (!device) {
      throw new NotFoundException('Device session not found, expired, or already authenticated');
    }

    return device;
  }

  // DELETE: Remove device session
  async remove(code: string) {
    const device = await this.deviceModel.findOneAndDelete({ code });

    if (!device) {
      throw new NotFoundException('Device session not found');
    }

    return { message: 'Device session deleted' };
  }
}
