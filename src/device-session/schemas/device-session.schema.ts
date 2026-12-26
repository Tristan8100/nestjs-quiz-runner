
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DeviceSessionDocument = HydratedDocument<DeviceSession>;

@Schema({ timestamps: true, collection: 'device_sessions' })
export class DeviceSession {
  @Prop({ required: true, unique: true, index: true })
  code: string;

  @Prop({ type: String, default: null })
  token: string | null;

  @Prop({ default: false })
  authenticated: boolean;

  @Prop({ required: true })
  expiresAt: Date;
}

export const DeviceSessionSchema =
  SchemaFactory.createForClass(DeviceSession);

DeviceSessionSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 },
);
