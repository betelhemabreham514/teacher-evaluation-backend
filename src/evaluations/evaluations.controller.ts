import { Controller, Get, Post, Body } from '@nestjs/common';
import { EvaluationService } from './evaluations.service';

@Controller('evaluations')
export class EvaluationController {
  constructor(private readonly evaluationService: EvaluationService) {}

  @Post()
  async create(@Body() body: any) {
    // ከፍሮንትኤንድ የሚመጣውን መረጃ በቀጥታ ለመቀበል እና ለማስተላለፍ
    return this.evaluationService.create(body);
  }

  @Get()
  async findAll() {
    return this.evaluationService.findAll();
  }
}