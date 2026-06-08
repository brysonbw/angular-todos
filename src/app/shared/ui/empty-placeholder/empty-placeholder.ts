import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-empty-placeholder',
  imports: [CommonModule],
  templateUrl: './empty-placeholder.html',
  styleUrl: './empty-placeholder.css',
})
export class UIEmptyPlaceholder {
  // Props
  public readonly asCard = input<boolean>(false);
  public readonly text = input<string>('No data available.');
}
