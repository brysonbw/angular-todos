import { inject, Service } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Todo } from '@app/models/todo';
import { STORAGE_KEY_NAMESPACE } from '@utils/constants';

@Service()
export class TodoService {
  private _todosStorage = inject(LocalStorageService);

  // Subjects
  private _todosBehaviorSubject = new BehaviorSubject<Todo[]>(
    this._todosStorage.get<Todo[]>(STORAGE_KEY_NAMESPACE.TODOS) || [],
  );
  public todos$ = this._todosBehaviorSubject.asObservable();

  public constructor() {
    this.todos$.subscribe((todoState) => {
      this._todosStorage.set(STORAGE_KEY_NAMESPACE.TODOS, todoState);
    });
  }

  public getTodoById(id: string): Todo | undefined {
    const current = this._todosBehaviorSubject.value;
    return current.find((item) => item.id === id);
  }

  public addTodo(todo: Todo): void {
    const current = this._todosBehaviorSubject.value;
    this._todosBehaviorSubject.next([{ ...todo, createdAt: new Date().toISOString() }, ...current]);
  }

  public updateTodo(todo: Todo): void {
    const current = this._todosBehaviorSubject.value;

    const updated = current.map((item) =>
      item.id === todo.id ? { ...todo, updatedAt: new Date().toISOString() } : item,
    );

    this._todosBehaviorSubject.next(updated);
  }

  public deleteTodo(id: string): void {
    const current = this._todosBehaviorSubject.value;
    const updated = current.filter((item) => item.id !== id);
    this._todosBehaviorSubject.next(updated);
  }

  public clearTodos(): void {
    this._todosBehaviorSubject.next([]);
  }
}
