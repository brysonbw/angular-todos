import { Routes } from '@angular/router';
import { TodoDetailPage } from './todo-detail/todo-detail';
import { TodosListPage } from './todos-list/todos-list';

export const todosRoutes: Routes = [
  {
    path: '',
    component: TodosListPage,
  },
  {
    path: ':id',
    component: TodoDetailPage,
  },
];
