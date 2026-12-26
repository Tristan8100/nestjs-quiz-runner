
import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { DeviceSessionService } from './device-session.service';

@Controller('auth/device')
export class DeviceSessionController {
  constructor(private readonly deviceService: DeviceSessionService) {}

  @Post()
  create(@Body('code') code: string) {
    return this.deviceService.create(code);
  }

  @Get(':code')
  find(@Param('code') code: string) {
    return this.deviceService.findByCode(code);
  }

  @Put(':code')
  update(
    @Param('code') code: string,
    @Body('token') token: string,
  ) {
    return this.deviceService.update(code, token);
  }

  @Delete(':code')
  remove(@Param('code') code: string) {
    return this.deviceService.remove(code);
  }
}
