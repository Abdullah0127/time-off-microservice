import { Injectable } from '@nestjs/common';

@Injectable()
export class HcmService {
  private balances = [
    { employeeId: 1, balance: 10 },
    { employeeId: 2, balance: 5 },
  ];

  getBalance(employeeId: number) {
    const emp = this.balances.find((e) => e.employeeId === employeeId);
    return emp || null;
  }

  deductBalance(employeeId: number, days: number) {
    const emp = this.balances.find((e) => e.employeeId === employeeId);

    if (!emp) return false;

    if (emp.balance < days) return false;

    emp.balance -= days;
    return true;
  }
}
