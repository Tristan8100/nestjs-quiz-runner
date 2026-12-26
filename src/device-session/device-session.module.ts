import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DeviceSessionController } from './device-session.controller';
import { DeviceSessionService } from './device-session.service';
import {
  DeviceSession,
  DeviceSessionSchema,
} from './schemas/device-session.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: DeviceSession.name,
        schema: DeviceSessionSchema,
      },
    ]),
  ],
  controllers: [DeviceSessionController],
  providers: [DeviceSessionService],
  exports: [DeviceSessionService],
})
export class DeviceSessionModule {}