import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';

describe('TodosController', () => {
  let controller: TodosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodosController],
      providers: [TodosService],
    }).compile();

    controller = module.get<TodosController>(TodosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('getAll() should return todos from service', () => {
    const todos = controller.getAll();
    expect(todos).toEqual([]);
  });

  it('getOne() should return a todo by id', () => {
    const created = controller.create({ title: 'Buy milk' });
    const todo = controller.getOne(created.id);
    expect(todo).toBe(created);
    expect(todo.title).toBe('Buy milk');
  });

  it('getOne() should throw NotFoundException when todo does not exist', () => {
    expect(() => controller.getOne(999)).toThrow(NotFoundException);
  });

  it('create() should create and return a todo', () => {
    const todo = controller.create({ title: 'Buy milk' });
    expect(todo).toMatchObject({ title: 'Buy milk', completed: false });
    expect(todo.id).toBe(1);
    expect(controller.getAll()).toHaveLength(1);
  });

  it('update() should update and return the todo', () => {
    const created = controller.create({ title: 'Original' });
    const updated = controller.update(created.id, {
      title: 'Updated',
      completed: true,
    });
    expect(updated.title).toBe('Updated');
    expect(updated.completed).toBe(true);
    expect(updated.id).toBe(created.id);
  });

  it('remove() should delete the todo and return success', () => {
    const created = controller.create({ title: 'To remove' });
    const result = controller.remove(created.id);
    expect(result).toEqual({ success: true });
    expect(() => controller.getOne(created.id)).toThrow(NotFoundException);
  });
});
