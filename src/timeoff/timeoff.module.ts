import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimeoffController } from './timeoff.controller';
import { TimeoffService } from './timeoff.service';
import { TimeOff } from './timeoff.entity';
import { HcmModule } from '../hcm/hcm.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([TimeOff]),
    HcmModule, // 🔥 IMPORTANT
  ],
  controllers: [TimeoffController],
  providers: [TimeoffService],
})
export class TimeoffModule {}
