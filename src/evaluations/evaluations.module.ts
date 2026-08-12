import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationController } from './evaluations.controller'; // evaluations.controller
import { EvaluationService } from './evaluations.service';       // evaluations.service
import { Evaluation } from './evaluation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Evaluation])],
  controllers: [EvaluationController],
  providers: [EvaluationService],
})
export class EvaluationsModule {}