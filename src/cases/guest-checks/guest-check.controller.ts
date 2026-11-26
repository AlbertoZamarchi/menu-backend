
import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { GuestCheckService } from './guest-check.service';
import { CreateGuestCheckDto } from './dto/create-guest-check';
import { GuestCheck } from './guest-check.entity';

@Controller('guest-checks')
export class GuestCheckController {

  constructor(
    private readonly service: GuestCheckService
  ) {}

  @Get()
  findAll(): Promise<GuestCheck[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe)
    id: string,
  ): Promise<GuestCheck> {
    return this.service.findOne(id);
  }

  @Post()
  create(
    @Body() dto: CreateGuestCheckDto
  ): Promise<GuestCheck> {
    return this.service.create(dto);
  }

  @Patch(':id/close')
  close(
    @Param('id', ParseUUIDPipe)
    id: string
  ): Promise<GuestCheck> {
    return this.service.close(id);
  }

}
