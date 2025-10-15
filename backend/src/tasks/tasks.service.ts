import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  // 🔹 Listar todas as tarefas do usuário
  async findAll(userId: number) {
    return this.prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // 🔹 Ler uma tarefa específica (GET /tasks/:id)
  async findOne(id: number, userId: number) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task || task.userId !== userId) {
      throw new NotFoundException('Tarefa não encontrada');
    }
    return task;
  }

  // 🔹 Criar nova tarefa
  async create(
    userId: number,
    data: { title: string; description?: string; status?: string },
  ) {
    return this.prisma.task.create({
      data: {
        title: data.title,
        description: data.description || '',
        status: data.status || 'pendente',
        userId,
      },
    });
  }

  // 🔹 Atualizar tarefa (título, descrição ou status)
  async update(id: number, userId: number, data: any) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task || task.userId !== userId) {
      throw new NotFoundException('Tarefa não encontrada');
    }

    const updates: any = {};

    if (data.title) updates.title = data.title;
    if (data.description !== undefined) updates.description = data.description;

    if (data.status) {
      updates.status = data.status;
      updates.completed = data.status === 'concluída';
      updates.completedAt = data.status === 'concluída' ? new Date() : null;
    }

    // Atualiza a data de modificação
    updates.updatedAt = new Date();

    console.log('Atualizando tarefa', { id, updates });
    return this.prisma.task.update({ where: { id }, data: updates });
  }

  // 🔹 Excluir tarefa
  async delete(id: number, userId: number) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task || task.userId !== userId) {
      throw new NotFoundException('Tarefa não encontrada');
    }

    await this.prisma.task.delete({ where: { id } });
    return { message: 'Tarefa excluída com sucesso' };
  }
}