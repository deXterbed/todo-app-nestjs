import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { TodosService } from './todos.service';

const mockTodo = (overrides: Partial<{ id: number; title: string; completed: boolean; createdAt: Date }> = {}) => ({
  id: 1,
  title: 'Learn NestJS',
  completed: false,
  createdAt: new Date(),
  ...overrides,
});

describe('TodosService', () => {
  let service: TodosService;
  let prisma: {
    todo: {
      findMany: jest.Mock;
      create: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      todo: {
        findMany: jest.fn(),
        create: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TodosService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<TodosService>(TodosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll() should return empty array initially', async () => {
    prisma.todo.findMany.mockResolvedValue([]);
    const result = await service.findAll();
    expect(result).toEqual([]);
  });

  it('findOne() should return a todo by id', async () => {
    const created = mockTodo({ id: 1, title: 'Learn NestJS' });
    prisma.todo.findUnique.mockResolvedValue(created);
    const todo = await service.findOne(1);
    expect(todo).toEqual(created);
    expect(todo.title).toBe('Learn NestJS');
  });

  it('findOne() should throw NotFoundException when todo does not exist', async () => {
    prisma.todo.findUnique.mockResolvedValue(null);
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('create() should add a todo and return it', async () => {
    const created = mockTodo({ id: 1, title: 'Learn NestJS' });
    prisma.todo.create.mockResolvedValue(created);
    prisma.todo.findMany.mockResolvedValue([created]);
    const todo = await service.create('Learn NestJS');
    expect(todo).toMatchObject({ title: 'Learn NestJS', completed: false });
    expect(todo.id).toBe(1);
    const all = await service.findAll();
    expect(all).toHaveLength(1);
    expect(all[0]).toEqual(todo);
  });

  it('create() should increment id for each todo', async () => {
    const first = mockTodo({ id: 1, title: 'First' });
    const second = mockTodo({ id: 2, title: 'Second' });
    prisma.todo.create.mockResolvedValueOnce(first).mockResolvedValueOnce(second);
    const a = await service.create('First');
    const b = await service.create('Second');
    expect(a.id).toBe(1);
    expect(b.id).toBe(2);
  });

  it('update() should apply partial update and return the todo', async () => {
    const created = mockTodo({ id: 1, title: 'Original' });
    const updated = { ...created, title: 'Updated', completed: true };
    prisma.todo.update.mockResolvedValue(updated);
    prisma.todo.findMany.mockResolvedValue([updated]);
    const result = await service.update(1, {
      title: 'Updated',
      completed: true,
    });
    expect(result.title).toBe('Updated');
    expect(result.completed).toBe(true);
    expect(result.id).toBe(1);
  });

  it('update() should allow updating only some fields', async () => {
    const created = mockTodo({ id: 1, title: 'Original' });
    const updated = { ...created, completed: true };
    prisma.todo.update.mockResolvedValue(updated);
    const result = await service.update(1, { completed: true });
    expect(result.title).toBe('Original');
    expect(result.completed).toBe(true);
  });

  it('update() should throw NotFoundException when todo does not exist', async () => {
    prisma.todo.update.mockRejectedValue(new Error('Record to update not found'));
    await expect(service.update(999, { title: 'Nope' })).rejects.toThrow();
  });

  it('remove() should delete the todo', async () => {
    const created = mockTodo({ id: 1, title: 'To remove' });
    prisma.todo.delete.mockResolvedValue(created);
    prisma.todo.findUnique.mockResolvedValue(null);
    await service.remove(1);
    expect(prisma.todo.delete).toHaveBeenCalledWith({ where: { id: 1 } });
    await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
  });

  it('remove() should throw NotFoundException when todo does not exist', async () => {
    prisma.todo.delete.mockRejectedValue(new Error('Record to delete not found'));
    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
  });
});
