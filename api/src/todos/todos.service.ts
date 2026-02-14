import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TodosService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.todo.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    const todo = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    return todo;
  }

  create(title: string) {
    return this.prisma.todo.create({
      data: {
        title,
      },
    });
  }

  update(id: number, data: Prisma.TodoUpdateInput) {
    return this.prisma.todo.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    try {
      await this.prisma.todo.delete({
        where: { id },
      });
    } catch {
      throw new NotFoundException('Todo not found');
    }
  }
}
