import { NotFoundException } from '@nestjs/common';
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

  it('findOne() should return a todo by id', () => {
    const created = service.create('Learn NestJS');
    const todo = service.findOne(created.id);
    expect(todo).toBe(created);
    expect(todo.title).toBe('Learn NestJS');
  });

  it('findOne() should throw NotFoundException when todo does not exist', () => {
    expect(() => service.findOne(999)).toThrow(NotFoundException);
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

  it('update() should apply partial update and return the todo', () => {
    const created = service.create('Original');
    const updated = service.update(created.id, {
      title: 'Updated',
      completed: true,
    });
    expect(updated.title).toBe('Updated');
    expect(updated.completed).toBe(true);
    expect(updated.id).toBe(created.id);
    expect(service.findAll()[0]).toBe(updated);
  });

  it('update() should allow updating only some fields', () => {
    const created = service.create('Original');
    const updated = service.update(created.id, { completed: true });
    expect(updated.title).toBe('Original');
    expect(updated.completed).toBe(true);
  });

  it('update() should throw NotFoundException when todo does not exist', () => {
    expect(() => service.update(999, { title: 'Nope' })).toThrow(
      NotFoundException,
    );
  });

  it('remove() should delete the todo', () => {
    const created = service.create('To remove');
    service.remove(created.id);
    expect(service.findAll()).toHaveLength(0);
    expect(() => service.findOne(created.id)).toThrow(NotFoundException);
  });

  it('remove() should throw NotFoundException when todo does not exist', () => {
    expect(() => service.remove(999)).toThrow(NotFoundException);
  });
});
