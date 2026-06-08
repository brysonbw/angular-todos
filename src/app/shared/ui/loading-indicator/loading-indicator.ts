import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-loading-indicator',
  imports: [],
  templateUrl: './loading-indicator.html',
  styleUrl: './loading-indicator.css',
})
export class UILoadingIndicator {
  // Props
  public readonly size = input<'small' | 'large'>();
  public readonly text = input<string>('Loading...');
}
