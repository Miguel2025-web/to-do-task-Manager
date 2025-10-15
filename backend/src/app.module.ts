import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module'; //  importando autenticador.

@Module({
  imports: [TasksModule, AuthModule], // adicionando o módulo.
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}