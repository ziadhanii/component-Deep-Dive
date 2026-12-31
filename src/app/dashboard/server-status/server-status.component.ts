import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-server-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
export class ServerStatusComponent {
  currentStatus = 'online';
}
