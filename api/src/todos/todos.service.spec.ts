import { Test, TestingModule } from '@nestjs/testing';
import { TodosService } from './todos.service';

describe('TodosService', () => {
  let service: TodosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TodosService],
    }).compile();

    service = module.get<TodosService>(TodosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll() should return empty array initially', () => {
    expect(service.findAll()).toEqual([]);
  });

  it('create() should add a todo and return it', () => {
    const todo = service.create('Learn NestJS');
    expect(todo).toMatchObject({ title: 'Learn NestJS', completed: false });
    expect(todo.id).toBe(1);
    expect(service.findAll()).toHaveLength(1);
    expect(service.findAll()[0]).toBe(todo);
  });

  it('create() should increment id for each todo', () => {
    const first = service.create('First');
    const second = service.create('Second');
    expect(first.id).toBe(1);
    expect(second.id).toBe(2);
  });
});
