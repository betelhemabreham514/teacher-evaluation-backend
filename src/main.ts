import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // 1. CORS ማንቃቱን አረጋግጥ (ከፍሮንትኤንድ ጋር መረጃ ለመለዋወጥ)
  app.enableCors();

  // 2. ፖርቱ 3001 መሆኑን እዚህ እናረጋግጣለን
  await app.listen(3001);
  console.log(`Backend server is running on: http://localhost:3001`);
}
bootstrap();