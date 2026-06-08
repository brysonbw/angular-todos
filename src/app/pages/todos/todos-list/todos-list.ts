import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TodoList } from '@app/components/todo/todo-list/todo-list';
import { Todo } from '@app/models/todo';
import { TodoService } from '@app/services/todo.service';
import { UILoadingIndicator } from '@app/shared/ui/loading-indicator/loading-indicator';
import { delay } from 'rxjs';
import { UIDialog } from '@app/shared/ui/dialog/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GUUID } from '@utils/helpers';
import { FieldError } from '@app/types';

type TodoFormGroup = {
  id: FormControl<string | null>;
  content: FormControl<string>;
  completed: FormControl<boolean>;
};

@Component({
  selector: 'app-todos-list',
  imports: [AsyncPipe, TodoList, UILoadingIndicator, UIDialog, ReactiveFormsModule],
  templateUrl: './todos-list.html',
  styleUrl: './todos-list.css',
})
export class TodosListPage implements OnInit {
  // Variables
  private _router = inject(Router);
  private _todoService = inject(TodoService);
  private _formSubmitted = false;

  public todos$ = this._todoService.todos$.pipe(delay(500));
  public todoDialog = viewChild<UIDialog>('todoDialog');
  public isEditingTodo = false;
  public todoForm!: FormGroup<TodoFormGroup>;

  // Getter/Setter
  public get contentInvalid(): FieldError {
    const control = this.todoForm.get('content');
    if (this._formSubmitted && control?.invalid) {
      if (control.hasError('required')) {
        return 'required.';
      } else if (control.hasError('maxlength')) {
        return `must be at most ${control.getError('maxlength').requiredLength} characters.`;
      }
    }
    return false;
  }

  public ngOnInit(): void {
    this._initializeTodoForm();
  }

  public navigateToTodoDetail(todo: Todo): void {
    if (todo?.id) {
      this._router.navigate(['/todos', todo.id]);
    }
  }

  public handleDeleteTodoItem(todo: Todo): void {
    this._todoService.deleteTodo(todo.id);
  }

  public handleEditTodoItem(todo: Todo): void {
    this.isEditingTodo = true;
    this.todoForm.patchValue({
      id: todo.id,
      content: todo.content,
    });
    this.todoDialog()?.open();
  }

  public handleToggleTodoCompleted(payload: { id: string; isChecked: boolean }): void {
    let todoFound = this._todoService.getTodoById(payload.id);
    if (todoFound) {
      todoFound = {
        ...todoFound,
        completed: payload.isChecked,
      };
    }
    this._todoService.updateTodo(todoFound as Todo);
  }

  public onAddTodo(): void {
    this.todoDialog()?.open();
  }

  public onClearAll(): void {
    this._todoService.clearTodos();
  }

  public onSubmitTodoForm(): void {
    this._formSubmitted = true;

    if (this.todoForm.valid) {
      const formValue = this.todoForm.value;
      const isEditing = formValue.id;

      if (isEditing) {
        const todo: Todo = {
          id: formValue.id!,
          content: formValue.content ?? '',
          completed: formValue.completed ?? false,
        };
        this._todoService.updateTodo(todo);
      } else {
        const todo: Todo = {
          id: GUUID(),
          content: formValue.content ?? '',
          completed: false,
        };
        this._todoService.addTodo(todo);
      }

      this.onCancel();
    }
  }

  public onCancel(): void {
    this.todoDialog()?.close();
    this.todoForm.reset();
    this.isEditingTodo = false;
    this._formSubmitted = false;
  }

  private _initializeTodoForm(): void {
    this.todoForm = new FormGroup<TodoFormGroup>({
      id: new FormControl(null),
      content: new FormControl('', {
        validators: [Validators.required, Validators.maxLength(3000)],
        nonNullable: true,
      }),
      completed: new FormControl(false, { nonNullable: true }),
    });
  }
}
