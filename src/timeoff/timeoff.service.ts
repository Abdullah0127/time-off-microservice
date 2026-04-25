import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TimeOff } from './timeoff.entity';
import { CreateTimeOffDto } from './dto/create-timeoff.dto';
import { HcmService } from '../hcm/hcm.service';

@Injectable()
export class TimeoffService {
  constructor(
    @InjectRepository(TimeOff)
    private repo: Repository<TimeOff>,
    private hcmService: HcmService,
  ) {}

  getAllRequests() {
    return this.repo.find();
  }

  createRequest(data: CreateTimeOffDto) {
    const balance = this.hcmService.getBalance(data.employeeId);

    if (!balance || balance.balance < data.days) {
      throw new Error('Insufficient balance');
    }

    this.hcmService.deductBalance(data.employeeId, data.days);

    const request = this.repo.create({
      employeeId: data.employeeId,
      days: data.days,
      status: 'APPROVED',
    });

    return this.repo.save(request);
  }
}
