import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-control',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css'
})
export class ControlComponent {
  readonly label = input.required<string>();
}
