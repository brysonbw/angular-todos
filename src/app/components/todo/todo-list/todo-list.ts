import { Component, input, output } from '@angular/core';
import { UIEmptyPlaceholder } from '@app/shared/ui/empty-placeholder/empty-placeholder';
import { TodoItem } from '../todo-item/todo-item';
import { Todo } from '@app/models/todo';
import { faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem, UIEmptyPlaceholder, FontAwesomeModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  // Props
  public readonly items = input<Todo[]>([]);

  // Outputs
  public todoItemClicked = output<Todo>();
  public toggleTodoCompleted = output<{ id: string; isChecked: boolean }>();
  public deleteTodoItem = output<Todo>();
  public editTodoItem = output<Todo>();

  // Variables
  public readonly faTrash = faTrash;
  public readonly faEdit = faPencil;

  // Methods
  public onToggleTodoCompleted(payload: { id: string; isChecked: boolean }): void {
    this.toggleTodoCompleted.emit(payload);
  }

  public onTodoItemClick(todo: Todo): void {
    this.todoItemClicked.emit(todo);
  }

  public onDeleteTodoItem(todo: Todo): void {
    this.deleteTodoItem.emit(todo);
  }

  public onEditTodoItem(todo: Todo): void {
    this.editTodoItem.emit(todo);
  }
}
