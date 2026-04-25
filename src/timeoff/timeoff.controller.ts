import { Controller, Get, Post, Body } from '@nestjs/common';
import { TimeoffService } from './timeoff.service';
import { CreateTimeOffDto } from './dto/create-timeoff.dto';

@Controller('timeoff')
export class TimeoffController {
  constructor(private readonly timeoffService: TimeoffService) {}

  @Get()
  getAll() {
    return this.timeoffService.getAllRequests();
  }

  @Post()
  create(@Body() body: CreateTimeOffDto) {
    return this.timeoffService.createRequest(body);
  }
}
