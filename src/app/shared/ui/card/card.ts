import { Component } from '@angular/core';
import { UI_COMPONENT_ATTRS } from '@utils/constants';

@Component({
  selector: 'app-ui-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class UICard {
  // Props
  public readonly UI_COMPONENT_ATTRS = UI_COMPONENT_ATTRS;
}
