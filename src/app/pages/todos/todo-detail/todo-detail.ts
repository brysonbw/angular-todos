import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoItem } from '@app/components/todo/todo-item/todo-item';
import { TodoService } from '@app/services/todo.service';
import { UIEmptyPlaceholder } from '@app/shared/ui/empty-placeholder/empty-placeholder';

@Component({
  selector: 'app-todo-detail',
  imports: [TodoItem, DatePipe, UIEmptyPlaceholder],
  templateUrl: './todo-detail.html',
  styleUrl: './todo-detail.css',
})
export class TodoDetailPage {
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _todoService = inject(TodoService);
  private _todoId = this._route.snapshot.paramMap.get('id') ?? '';

  public todo = this._todoService.getTodoById(this._todoId);

  public navigateBack(): void {
    this._router.navigate(['/todos']);
  }
}
