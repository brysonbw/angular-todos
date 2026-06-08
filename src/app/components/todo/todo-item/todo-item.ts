import { Component, input, output } from '@angular/core';
import { Todo } from '@app/models/todo';
import { UICard } from '@app/shared/ui/card/card';
import { UIEmptyPlaceholder } from '@app/shared/ui/empty-placeholder/empty-placeholder';

@Component({
  selector: 'app-todo-item',
  imports: [UICard, UIEmptyPlaceholder],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  // Props
  public readonly todo = input.required<Todo>();
  public readonly showCompletedCheckbox = input<boolean>(true);

  // Outputs
  public toggleTodoCompleted = output<{ id: string; isChecked: boolean }>();

  // Methods
  public onToggleCompletedChange(id: string, event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.toggleTodoCompleted.emit({ id, isChecked });
  }
}
