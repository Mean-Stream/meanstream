import {Component, ChangeDetectionStrategy} from '@angular/core';
import {appRoutes} from './app.routes';

@Component({
  selector: 'nestx-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent {
  title = 'example-web';
  routes = appRoutes;
}
