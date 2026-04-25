import { Module } from '@nestjs/common';
import { HcmService } from './hcm.service';
import { HcmController } from './hcm.controller';

@Module({
  controllers: [HcmController],
  providers: [HcmService],
  exports: [HcmService], // 🔥 IMPORTANT LINE
})
export class HcmModule {}
