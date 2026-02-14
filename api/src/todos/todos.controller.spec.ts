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

  it('create() should create and return a todo', () => {
    const todo = controller.create('Buy milk');
    expect(todo).toMatchObject({ title: 'Buy milk', completed: false });
    expect(todo.id).toBe(1);
    expect(controller.getAll()).toHaveLength(1);
  });
});
