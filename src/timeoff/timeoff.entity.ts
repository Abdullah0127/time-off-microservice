import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class TimeOff {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  employeeId!: number;

  @Column()
  days!: number;

  @Column({ default: 'PENDING' })
  status!: string;
}
