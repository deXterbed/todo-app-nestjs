import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';

const mockTodo = (overrides: Partial<{ id: number; title: string; completed: boolean }> = {}) => ({
  id: 1,
  title: 'Buy milk',
  completed: false,
  ...overrides,
});

describe('TodosController', () => {
  let controller: TodosController;
  let todosService: {
    findAll: jest.Mock;
    findOne: jest.Mock;
    create: jest.Mock;
    update: jest.Mock;
    remove: jest.Mock;
  };

  beforeEach(async () => {
    todosService = {
      findAll: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodosController],
      providers: [
        { provide: TodosService, useValue: todosService },
      ],
    }).compile();

    controller = module.get<TodosController>(TodosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('getAll() should return todos from service', async () => {
    todosService.findAll.mockResolvedValue([]);
    const todos = await controller.getAll();
    expect(todos).toEqual([]);
  });

  it('getOne() should return a todo by id', async () => {
    const todo = mockTodo({ id: 1, title: 'Buy milk' });
    todosService.findOne.mockResolvedValue(todo);
    const result = await controller.getOne(1);
    expect(result).toEqual(todo);
    expect(result.title).toBe('Buy milk');
  });

  it('getOne() should throw NotFoundException when todo does not exist', async () => {
    todosService.findOne.mockRejectedValue(new NotFoundException('Todo not found'));
    await expect(controller.getOne(999)).rejects.toThrow(NotFoundException);
  });

  it('create() should create and return a todo', async () => {
    const todo = mockTodo({ id: 1, title: 'Buy milk' });
    todosService.create.mockResolvedValue(todo);
    const result = await controller.create({ title: 'Buy milk' });
    expect(result).toMatchObject({ title: 'Buy milk', completed: false });
    expect(result.id).toBe(1);
    expect(todosService.create).toHaveBeenCalledWith('Buy milk');
  });

  it('update() should update and return the todo', async () => {
    const created = mockTodo({ id: 1, title: 'Original' });
    const updated = { ...created, title: 'Updated', completed: true };
    todosService.update.mockResolvedValue(updated);
    const result = await controller.update(1, {
      title: 'Updated',
      completed: true,
    });
    expect(result.title).toBe('Updated');
    expect(result.completed).toBe(true);
    expect(result.id).toBe(1);
  });

  it('remove() should delete the todo and return success', async () => {
    todosService.remove.mockResolvedValue(undefined);
    const result = controller.remove(1);
    expect(result).toEqual({ success: true });
    expect(todosService.remove).toHaveBeenCalledWith(1);
  });
});
