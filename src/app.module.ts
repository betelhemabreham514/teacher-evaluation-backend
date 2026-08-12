import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity';
import { Evaluation } from './evaluations/evaluation.entity';
import { EvaluationsModule } from './evaluations/evaluations.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'teachers_performance.db',
      entities: [User, Evaluation], // Evaluation entity ተጨምሯል
      synchronize: true,
    }),
    UsersModule,
    EvaluationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}