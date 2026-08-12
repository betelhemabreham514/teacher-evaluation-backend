import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('evaluations')
export class Evaluation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  teacherName!: string;

  @Column()
  subject!: string;

  @Column()
  department!: string;

  @Column('float')
  rating!: number;

  @Column({ nullable: true })
  comments?: string;
}