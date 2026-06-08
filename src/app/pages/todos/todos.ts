import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-todos',
  imports: [RouterOutlet],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class TodosPage {}
