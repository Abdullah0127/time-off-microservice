import { Controller, Get, Param } from '@nestjs/common';
import { HcmService } from './hcm.service';

@Controller('hcm')
export class HcmController {
  constructor(private readonly hcmService: HcmService) {}

  @Get(':id')
  getBalance(@Param('id') id: string) {
    return this.hcmService.getBalance(Number(id));
  }
}
