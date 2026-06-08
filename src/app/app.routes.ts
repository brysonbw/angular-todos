import { Routes } from '@angular/router';
import { environment } from '@environments/environment.development';
import { TodosPage } from './pages/todos/todos';
import { NotFoundPage } from './pages/not-found/not-found';
import { todosRoutes } from './pages/todos/todos.routes';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'todos',
    pathMatch: 'full',
  },
  {
    path: 'todos',
    component: TodosPage,
    children: todosRoutes,
  },
  // Catch all - 404 not found
  {
    path: '**',
    component: NotFoundPage,
    title: `${environment.appName} | Page Not Found`,
  },
];
