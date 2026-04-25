import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimeoffModule } from './timeoff/timeoff.module';
import { HcmModule } from './hcm/hcm.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    TimeoffModule,
    HcmModule,
  ],
})
export class AppModule {}
