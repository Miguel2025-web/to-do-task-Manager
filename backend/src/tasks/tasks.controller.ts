import { Controller, Get, Post, Put, Delete, Body, Param, Req, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';

 
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  // GET /tasks - lista todas as tarefas do usuário
  @Get()
  async findAll(@Req() req: any) {
    const userId = req.userId || 1; // mock temporário
    return this.tasksService.findAll(userId);
  }

  // ✅ GET /tasks/:id - lê uma tarefa específica
  @Get(':id')
  async findOne(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = req.userId || 1;
    return this.tasksService.findOne(id, userId);
  }

  // POST /tasks - cria nova tarefa
  @Post()
  async create(@Req() req: any, @Body() body: any) {
    const userId = req.userId || 1;
    return this.tasksService.create(userId, body);
  }

  // PUT /tasks/:id - atualiza título, descrição ou status
  @Put(':id')
  async update(
    @Req() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any,
  ) {
    const userId = req.userId || 1;
    return this.tasksService.update(id, userId, body);
  }

  // DELETE /tasks/:id - exclui tarefa
  @Delete(':id')
  async delete(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = req.userId || 1;
    return this.tasksService.delete(id, userId);
  }
}