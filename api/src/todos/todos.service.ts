import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.model';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private nextId = 1;

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    return todo;
  }

  create(title: string): Todo {
    const todo: Todo = {
      id: this.nextId++,
      title,
      completed: false,
    };

    this.todos.push(todo);
    return todo;
  }

  update(id: number, data: Partial<Omit<Todo, 'id'>>): Todo {
    const todo = this.findOne(id);

    Object.assign(todo, data);

    return todo;
  }

  remove(id: number): void {
    const index = this.todos.findIndex((t) => t.id === id);

    if (index === -1) {
      throw new NotFoundException('Todo not found');
    }

    this.todos.splice(index, 1);
  }
}
