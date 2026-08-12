import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Evaluation } from './evaluation.entity';

@Injectable()
export class EvaluationService {
  constructor(
    @InjectRepository(Evaluation)
    private evaluationRepository: Repository<Evaluation>,
  ) {}

  // Register a new evaluation
  async create(evaluationData: Partial<Evaluation>): Promise<Evaluation> {
    const evaluation = this.evaluationRepository.create(evaluationData);
    return await this.evaluationRepository.save(evaluation);
  }

  // Retrieve all evaluations
  async findAll(): Promise<Evaluation[]> {
    return await this.evaluationRepository.find();
  }
}