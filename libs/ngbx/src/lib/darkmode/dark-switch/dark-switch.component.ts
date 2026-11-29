import {Component, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormsModule} from '@angular/forms';

import {ThemeService} from '../theme.service';

/**
 * A simple boolean toggle for enabling dark mode.
 * Enabling the toggle sets the theme to `dark`, while disabling sets it to `light`.
 */
@Component({
  selector: 'ngbx-darkmode-switch',
  templateUrl: './dark-switch.component.html',
  styleUrls: ['./dark-switch.component.scss'],
  imports: [FormsModule],
})
export class DarkSwitchComponent {
  private themeService = inject(ThemeService);
  theme = toSignal(this.themeService.theme$);

  setDark(enabled: boolean): void {
    this.themeService.theme = enabled ? 'dark' : 'light';
  }
}
