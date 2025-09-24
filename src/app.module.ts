import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoursesModule } from './courses/courses.module';
import { LivrosModule } from './livros/livros.module';

@Module({
  imports: [CoursesModule, LivrosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
